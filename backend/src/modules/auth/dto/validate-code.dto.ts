import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class ValidateCodeDto {
  @ApiProperty({ description: 'E-mail do usuário', example: 'joao@example.com' })
  @IsEmail({}, { message: 'E-mail inválido.' })
  @IsNotEmpty({ message: 'E-mail é obrigatório.' })
  email: string;

  @ApiProperty({ description: 'Código de 6 dígitos', example: '123456' })
  @IsString()
  @Length(6, 6, { message: 'o código deve ter 6 dígitos.' })
  @IsNotEmpty({ message: 'Código é obrigatório.' })
  code: string;
}
