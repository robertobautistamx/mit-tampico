import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { buildCorsOptions } from './config/cors.config';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  app.enableCors(buildCorsOptions());
  app.setGlobalPrefix('api/v1');

  const port = process.env.PORT ?? 3000;
  const env = process.env.NODE_ENV ?? 'development';
  await app.listen(port);
  logger.log(`Multiservicios Integrales Tampico API running on port ${port} (${env})`);
}
void bootstrap();
