import { Controller, Get, Post, Body, Param, Put, Delete, ParseIntPipe } from '@nestjs/common';
import { ImageGalleryService } from './image_gallery.service';
import { ImageGallery } from '../../models/image_gallery_entity';

@Controller('image_gallery')
export class ImageGalleryController {
  constructor(private readonly imageGalleryService: ImageGalleryService) {}

  @Get()
  findAll(): Promise<ImageGallery[]> {
    return this.imageGalleryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<ImageGallery | null> {
    return this.imageGalleryService.findOne(id);
  }

  @Post()
  create(@Body() imageGallery: Partial<ImageGallery>): Promise<ImageGallery> {
    return this.imageGalleryService.create(imageGallery);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() imageGallery: Partial<ImageGallery>,
  ): Promise<ImageGallery | null> {
    return this.imageGalleryService.update(id, imageGallery);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.imageGalleryService.remove(id);
  }
}
