import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ConfigService } from '@nestjs/config';
import {
  WINSTON_MODULE_NEST_PROVIDER,
  WINSTON_MODULE_PROVIDER,
} from 'nest-winston';
import winston from 'winston';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));

  const logger: winston.Logger = app.get(WINSTON_MODULE_PROVIDER);
  app.useGlobalFilters(new HttpExceptionFilter(logger));

  const config = new DocumentBuilder()
    .setTitle('Belajar Nest JS')
    .setDescription('Dokumentasi REST API menggunakan NestJS dan OpenAPI')
    .setVersion('1.0.0')
    .addServer('http://localhost:3000', 'Local Development Server')
    .addServer('https://staging-api.belajar-nest.com', 'Staging Test Server')
    .addServer('https://api.belajar-nest.com', 'Production Server')
    .addTag('Auth', 'Endpoint untuk registrasi dan autentikasi')
    .addTag('Users', 'Endpoint untuk manajemen data user')
    .addTag('Products', 'Endpoint untuk manajemen data produk')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Masukkan JWT Token di sini',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api-docs', app, document);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 3000);
  await app.listen(port);
}
bootstrap();
