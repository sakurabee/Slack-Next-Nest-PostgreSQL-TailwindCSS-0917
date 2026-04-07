import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Serve uploaded assets (e.g. avatars) from `/image/*`
  app.useStaticAssets(join(process.cwd(), 'public'), { prefix: '/' });

  app.enableCors({
    origin: ["http://localhost:3000",
      "http://192.168.137.122:3000"],
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // All routes will be available under `/api/*`
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 5000, '0.0.0.0');
  console.log(`Server is running on port ${process.env.PORT ?? 5000} with IP ${process.env.IP ?? '0.0.0.0'}`);
}
bootstrap();
