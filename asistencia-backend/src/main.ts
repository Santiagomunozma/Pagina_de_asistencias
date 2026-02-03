import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common'; // <-- Importar

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Prefijo Global de API (ej. http://localhost:3000/api/...)
  app.setGlobalPrefix('api');

  // 2. Activar Validación Global para DTOs
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // No permite propiedades que no estén en el DTO
    forbidNonWhitelisted: true, // Lanza error si se envían propiedades no permitidas
    transform: true, // Transforma los payloads a las clases DTO
  }));

  // 3. Habilitar CORS para el frontend local
  app.enableCors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  });

  await app.listen(3000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();