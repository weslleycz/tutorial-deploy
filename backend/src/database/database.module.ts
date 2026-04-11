import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import path from 'path';
import { AppDataSource } from './data-source';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      ...AppDataSource.options,
      synchronize: false,
      logging: process.env.NODE_ENV === 'development',

      entities: [path.join(__dirname, '/../**/*.entity{.ts,.js}')],
      migrations: [path.join(__dirname, '/../database/migrations/*{.ts,.js}')],
    }),
  ],
})
export class DatabaseModule {}
