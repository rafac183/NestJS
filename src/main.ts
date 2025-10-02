import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe( {whitelist:true}))

  const config = new DocumentBuilder()
    .setTitle('Example NestJS')
    .setDescription('NestJSAPI description')
    .setVersion('1.0')
    .addTag('NestJS')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  app.enableCors({
    //Que dominio tiene permitido peddir cosas en nuestro backend
    //origin: 'http://localhost:3000'
  })
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
