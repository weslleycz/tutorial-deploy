import { ApiProperty } from '@nestjs/swagger';

export class MessageResponseDto {
  @ApiProperty({ description: 'Mensagem de retorno', example: 'Operação realizada com sucesso.' })
  message: string;
}
