import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from '@src/app.module';
import { NestFactory } from '@nestjs/core';
import { MikroORM } from '@mikro-orm/core';

require('ts-node').register();

/**
 * Bootstraps the NestJS application.
 * - Enables CORS for all origins.
 * - Runs pending MikroORM migrations on startup.
 * - Initializes Swagger UI at `/api` for REST controllers (e.g., posters).
 * - Starts server on `process.env.PORT` or 3000.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const orm = app.get(MikroORM);

  await orm.getMigrator().up();

  const options = new DocumentBuilder()
    .setTitle('Movies Api Documentation')
    .setDescription('')
    .setVersion('1.0.0')
    .build();

  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
