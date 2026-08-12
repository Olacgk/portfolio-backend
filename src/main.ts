import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { DomainExceptionFilter } from './shared/infrastructure/filters/domain-exception.filter';
import { TransformInterceptor } from './shared/infrastructure/interceptors/transform.interceptor';
import { RequestLoggerMiddleware } from './shared/infrastructure/middleware/request-logger.middleware';
import { NextFunction, Request, Response } from 'express';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const requestLogger = new RequestLoggerMiddleware();
  app.use((req: Request, res: Response, next: NextFunction) => requestLogger.use(req, res, next));
  app.use(helmet());
  app.enableCors({ origin: configService.get<string>('corsOrigin') });

  const apiPrefix = configService.get<string>('apiPrefix') ?? 'api';
  app.setGlobalPrefix(apiPrefix);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.useGlobalFilters(new DomainExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Portfolio API')
    .setDescription(
      "API de gestion du contenu d'un portfolio (projets, compétences, expériences, formations, témoignages, contact)",
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(`${apiPrefix}/docs`, app, document);

  const port = configService.get<number>('port') ?? 3000;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`Portfolio API démarrée sur http://localhost:${port}/${apiPrefix}`);
  // eslint-disable-next-line no-console
  console.log(`Documentation Swagger disponible sur http://localhost:${port}/${apiPrefix}/docs`);
}

bootstrap();
