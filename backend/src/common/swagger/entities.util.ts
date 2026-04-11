import { INestApplicationContext } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Constructor } from '../types';

export const getSwaggerEntities = (app: INestApplicationContext) => {
  const dataSource = app.get(DataSource);
  return dataSource.entityMetadatas
    .map((meta) => meta.target as Constructor)
    .filter((target) => typeof target === 'function');
}
