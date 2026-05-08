import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';

import { AppModule } from './modules/app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // bufferLogs helps avoid losing logs during bootstrap and is useful when
    // integrating centralized loggers later (e.g. pino/winston).
    bufferLogs: true,
  });

  // Helmet sets security-related HTTP headers (baseline hardening).
  app.use(helmet());
  // Cookies are used for refresh-token strategies in many mobile architectures.
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      // Reject unknown fields to prevent mass-assignment style bugs.
      whitelist: true,
      forbidNonWhitelisted: true,
      // Transform payloads into DTO classes for validation + typing.
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3000);
}

void bootstrap();
