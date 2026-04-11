import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class RefreshDto {
  @ApiProperty({ description: 'ID do usuário' })
  @IsUUID()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ description: 'Token de atualização' })
  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
