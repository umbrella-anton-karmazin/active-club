import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app.module';
import { loadEnv } from './config/load-env';

async function bootstrap() {
  loadEnv();
  const app = await NestFactory.create(AppModule);
  const port = Number(process.env.API_PORT);

  if (!port) {
    throw new Error('API_PORT is required');
  }

  await app.listen(port);
}

bootstrap();
