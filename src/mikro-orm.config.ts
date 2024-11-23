import * as dotenv from 'dotenv';
import * as fs from 'fs';
import { defineConfig } from '@mikro-orm/mysql';

const env = dotenv.config();

export default defineConfig({
  entities: ['./dist/modules/**/entities/*.entity.js'],
  entitiesTs: ['./src/modules/**/entities/*.entity.ts'],
  dbName: process.env['DB_NAME'],
  port: parseInt(process.env['DB_PORT']),
  user: process.env['DB_USER'],
  host: process.env['DB_HOST'],
  password: process.env['DB_PASS'],
  debug: true,
  migrations: {
    tableName: 'migrations',
    path: './src/database/migrations',
    pathTs: './src/database/migrations',
    glob: '!(*.d).{js,ts}',
    transactional: true,
    emit: 'ts',
    disableForeignKeys: false,
    allOrNothing: true,
    safe: true,
  },
});
