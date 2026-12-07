import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { envConfig } from './common/config/env.config';
import { GlobalExceptionFilter } from './common/filter/global-exception.filter';
import { TransformInterceptor } from './common/interceptor/transform.interceptor';
import { CustomValidationPipe } from './common/pipe/custom-validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS ở API GATEWAY
  // app.enableCors();

  app.setGlobalPrefix('api/v1');
  // 1. Dùng Pipe Custom đã được đóng gói
  app.useGlobalPipes(new CustomValidationPipe());

  // 2. Chuẩn hóa Response & Exception Filter
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new GlobalExceptionFilter());

  // 3. Cấu hình OpenAPI / Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('BDS360 - Media Service API')
    .setDescription('API quản lý tải lên hình ảnh và tệp tin (Cloudinary)')
    .setVersion('1.0')
    .addServer('http://localhost:8080', 'API Gateway')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: "Nhập mã JWT Token của bạn vào đây (Không cần gõ chữ 'Bearer ')",
      },
      'bearerAuth',
    )
    .addSecurityRequirements('bearerAuth')
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('swagger', app, swaggerDocument, {
    jsonDocumentUrl: 'v3/api-docs',
  });

  const PORT = envConfig.MEDIA_PORT;
  await app.listen(PORT);
  console.log(`🚀 Service is running on port: ${PORT}`);
}

void bootstrap();