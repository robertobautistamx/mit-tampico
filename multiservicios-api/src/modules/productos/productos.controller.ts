import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from '../../models/productos_entity';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Get()
  findAll(): Promise<Producto[]> {
    return this.productosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Producto | null> {
    return this.productosService.findOne(id);
  }

  @Post()
  create(@Body() producto: Partial<Producto>): Promise<Producto> {
    return this.productosService.create(producto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() producto: Partial<Producto>,
  ): Promise<Producto | null> {
    return this.productosService.update(id, producto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.productosService.remove(id);
  }
}
