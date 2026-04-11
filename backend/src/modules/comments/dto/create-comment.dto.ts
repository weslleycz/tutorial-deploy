import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength, IsUUID } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'Este é o meu comentário legal' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  content: string;

  @ApiProperty({ description: 'ID da postagem' })
  @IsUUID()
  @IsNotEmpty()
  postId: string;
}
