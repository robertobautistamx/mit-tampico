import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { buildCorsOptions } from './config/cors.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(buildCorsOptions());
  app.setGlobalPrefix('api/v1');
  console.clear();
  console.log(`
====================================================
   Server running on port: ${process.env.PORT ?? 3000}
   Environment: ${process.env.NODE_ENV ?? 'development'}
====================================================

          ███╗   ███╗██╗████████╗
          ████╗ ████║██║╚══██╔══╝
          ██╔████╔██║██║   ██║
          ██║╚██╔╝██║██║   ██║
          ██║ ╚═╝ ██║██║   ██║
          ╚═╝     ╚═╝╚═╝   ╚═╝

     Multiservicios Integrales Tampico
====================================================
`);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();