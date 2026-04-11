import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
  .setTitle('API do Fórum')
  .setDescription('API RESTful para o fórum')
  .setVersion('1.0')
  .addBearerAuth()
  .build();
