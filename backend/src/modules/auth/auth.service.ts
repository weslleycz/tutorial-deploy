import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { MailUtil, PasswordUtil } from '../../common';
import { UsersRepository } from '../users';
import { UserResponseDto } from '../users/dto';
import { User } from '../users/entities';
import {
  AuthResponseDto,
  ForgotPasswordDto,
  LoginDto,
  RegisterDto,
  ResetPasswordDto,
  ValidateCodeDto,
  MessageResponseDto,
  TestEmailDto,
} from './dto';
import { JwtPayload } from './types/jwt-payload';

@Injectable()
export class AuthService {
  private resetCodes = new Map<string, { code: string; expiresAt: Date }>();

  constructor(
    private readonly userRepository: UsersRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    const { email, password, name } = registerDto;

    const userExists = await this.userRepository.existsByEmail(email);
    if (userExists) {
      throw new BadRequestException('E-mail já está em uso.');
    }

    const hashedPassword = await PasswordUtil.hash(password);

    const user = this.userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    const savedUser = await this.userRepository.save(user);

    return this.generateAuthResponse(savedUser);
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const { email, password } = loginDto;

    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    const isPasswordValid = await PasswordUtil.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    return this.generateAuthResponse(user);
  }

  async refreshTokens(
    userId: string,
    refreshToken: string,
  ): Promise<AuthResponseDto> {
    try {
      const payload: JwtPayload = await this.jwtService.verifyAsync(
        refreshToken,
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        },
      );

      if (payload.sub !== userId) {
        throw new ForbiddenException('Acesso negado.');
      }

      const user = await this.userRepository.findOne({ where: { id: userId } });
      if (!user) {
        throw new ForbiddenException('Acesso negado.');
      }

      return this.generateAuthResponse(user);
    } catch {
      throw new ForbiddenException('Acesso negado.');
    }
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto): Promise<MessageResponseDto> {
    const { email } = forgotPasswordDto;
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new BadRequestException('E-mail não encontrado.');
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 600000); // 10 minutes

    this.resetCodes.set(email, { code, expiresAt });

    await MailUtil.sendPasswordResetEmail(email, code);

    return { message: 'Código de redefinição enviado com sucesso.' };
  }

  async validateCode(validateCodeDto: ValidateCodeDto): Promise<MessageResponseDto> {
    const { email, code } = validateCodeDto;

    const reset = this.resetCodes.get(email);

    if (!reset || reset.code !== code) {
      throw new BadRequestException('Código inválido.');
    }

    if (reset.expiresAt.getTime() < Date.now()) {
      this.resetCodes.delete(email);
      throw new BadRequestException('Código expirado.');
    }

    return { message: 'Código validado com sucesso.' };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<MessageResponseDto> {
    const { email, code, password } = resetPasswordDto;

    const reset = this.resetCodes.get(email);

    if (!reset || reset.code !== code) {
      throw new BadRequestException('Código inválido.');
    }

    if (reset.expiresAt.getTime() < Date.now()) {
      this.resetCodes.delete(email);
      throw new BadRequestException('Código expirado.');
    }

    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new BadRequestException('Usuário não encontrado.');
    }

    user.password = await PasswordUtil.hash(password);
    await this.userRepository.save(user);

    // Delete the used reset code from memory
    this.resetCodes.delete(email);

    return { message: 'Senha redefinida com sucesso.' };
  }

  async testEmail(testEmailDto: TestEmailDto): Promise<MessageResponseDto> {
    const { email } = testEmailDto;
    await MailUtil.sendTestEmail(email);
    return { message: `E-mail de teste enviado para ${email}.` };
  }

  private async generateAuthResponse(user: User): Promise<AuthResponseDto> {
    const payload: JwtPayload = { sub: user.id, email: user.email };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: this.configService.get<string>(
          'JWT_EXPIRES_IN',
          '1d',
        ) as JwtSignOptions['expiresIn'],
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>(
          'JWT_REFRESH_EXPIRES_IN',
          '7d',
        ) as JwtSignOptions['expiresIn'],
      }),
    ]);

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user: this.mapUserToResponse(user),
    };
  }

  private mapUserToResponse(user: User): UserResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
