import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { ImagenesService } from './imagenes.service';
import { Imagen } from '../../models/imagenes_entity';

@Controller('imagenes')
export class ImagenesController {
  constructor(private readonly imagenesService: ImagenesService) {}

  @Get()
  findAll(): Promise<Imagen[]> {
    return this.imagenesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Imagen | null> {
    return this.imagenesService.findOne(id);
  }

  @Post()
  create(@Body() imagen: Partial<Imagen>): Promise<Imagen> {
    return this.imagenesService.create(imagen);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() imagen: Partial<Imagen>,
  ): Promise<Imagen | null> {
    return this.imagenesService.update(id, imagen);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.imagenesService.remove(id);
  }
}
