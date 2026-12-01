import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { Usuario } from '../models/usuarios_entity';
import { Producto } from '../models/productos_entity';
import { Categoria } from '../models/categorias_entity';
import { Imagen } from '../models/imagenes_entity';
import { Bitacora } from '../models/bitacora_entity';
import { ImageGallery } from '../models/image_gallery_entity';

export const databaseConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    type: 'mysql',
    host: config.get<string>('DB_HOST', 'localhost'),
    port: parseInt(config.get<string>('DB_PORT', '3306'), 10),
    username: config.get<string>('DB_USERNAME', 'root'),
    password: config.get<string>('DB_PASSWORD', ''),
    database: config.get<string>('DB_DATABASE', 'test'),
    entities: [Usuario, Producto, Categoria, Imagen, Bitacora, ImageGallery],
    synchronize: false,
    autoLoadEntities: true,
  }),
};
