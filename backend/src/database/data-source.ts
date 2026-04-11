import { config } from 'dotenv';
import path from 'path';
import 'reflect-metadata';
import { DataSource } from 'typeorm';
config();

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: process.env.DB_PATH as string,

  synchronize: false,
  logging: false,

  entities: [path.join(__dirname, '/../**/*.entity{.ts,.js}')],
  migrations: [path.join(__dirname, '/migrations/*{.ts,.js}')],
  subscribers: [path.join(__dirname, '/subscribers/*{.ts,.js}')],
});
