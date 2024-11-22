import * as dotenv from 'dotenv';
import * as fs from 'fs';
import { defineConfig } from '@mikro-orm/mysql';

const env = dotenv.parse(fs.readFileSync(`.env`));

export default defineConfig({
  entities: ['./dist/modules/**/entities/*.entity.js'],
  entitiesTs: ['./src/modules/**/entities/*.entity.ts'],
  dbName: env['DB_NAME'],
  port: parseInt(env['DB_PORT']),
  user: env['DB_USER'],
  host: env['DB_HOST'],
  password: env['DB_PASS'],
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
