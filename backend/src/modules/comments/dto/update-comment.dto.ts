import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UpdateCommentDto {
  @ApiProperty({ example: 'Conteúdo atualizado do comentário' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  content: string;
}
