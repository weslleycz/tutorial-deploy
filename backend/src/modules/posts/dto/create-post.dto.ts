import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'Meu primeiro post' })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  title: string;

  @ApiProperty({ example: 'Conteúdo detalhado do post...' })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  content: string;
}
