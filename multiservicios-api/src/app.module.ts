import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './database/database.config';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { ProductosModule } from './modules/productos/productos.module';
import { CategoriasModule } from './modules/categorias/categorias.module';
import { ImagenesModule } from './modules/imagenes/imagenes.module';
import { BitacoraModule } from './modules/bitacora/bitacora.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ImageGalleryModule } from './modules/image_gallery/image_gallery.module';
import { ContactoModule } from './modules/contacto/contacto.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync(databaseConfig),
    UsuariosModule,
    ProductosModule,
    CategoriasModule,
    ImagenesModule,
    BitacoraModule,
    DashboardModule,
    ImageGalleryModule,
    ContactoModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
