import * as dotenv from 'dotenv';
import { defineConfig } from '@mikro-orm/mysql';

dotenv.config();

/**
 * MikroORM configuration for MySQL.
 *
 * Database:
 * - Reads connection options from environment: DB_NAME, DB_PORT, DB_USER, DB_HOST, DB_PASS.
 * Migrations:
 * - Stored under `src/database/migrations`, emitted as TypeScript.
 */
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
