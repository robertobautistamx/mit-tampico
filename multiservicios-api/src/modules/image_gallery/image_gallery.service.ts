import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ImageGallery } from '../../models/image_gallery_entity';
import { createBadRequest, mapTypeOrmError } from '../../utils/dbErrorMapper';

@Injectable()
export class ImageGalleryService {
  constructor(
    @InjectRepository(ImageGallery)
    private readonly imageGalleryRepository: Repository<ImageGallery>,
  ) {}

  findAll(): Promise<ImageGallery[]> {
    return this.imageGalleryRepository.find({ relations: ['categoria'] });
  }

  findOne(id: number): Promise<ImageGallery | null> {
    return this.imageGalleryRepository.findOne({ where: { id }, relations: ['categoria'] });
  }

  async create(imageGallery: Partial<ImageGallery>): Promise<ImageGallery> {
    const titulo = String(imageGallery.titulo ?? '').trim();
    const imageUrl = String(imageGallery.image_url ?? '').trim();

    if (!titulo || !imageUrl || !imageGallery.categoria_id) {
      throw createBadRequest(
        'GALLERY_FIELDS_REQUIRED',
        'El título, la imagen y la categoría son obligatorios.',
      );
    }

    try {
      const nuevo = this.imageGalleryRepository.create({
        titulo,
        descripcion: imageGallery.descripcion ?? '',
        image_url: imageUrl,
        categoria_id: Number(imageGallery.categoria_id),
      });
      return await this.imageGalleryRepository.save(nuevo);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkNotFoundCode: 'GALLERY_CATEGORY_NOT_FOUND',
        fkNotFoundMessage: 'La categoría indicada no existe.',
      });
    }
  }

  async update(id: number, imageGallery: Partial<ImageGallery>): Promise<ImageGallery | null> {
    const next: Partial<ImageGallery> = {};

    if (typeof imageGallery.titulo === 'string') {
      const titulo = imageGallery.titulo.trim();
      if (!titulo) {
        throw createBadRequest('GALLERY_TITLE_REQUIRED', 'El título es obligatorio.');
      }
      next.titulo = titulo;
    }

    if (imageGallery.descripcion !== undefined) {
      next.descripcion = String(imageGallery.descripcion);
    }

    if (typeof imageGallery.image_url === 'string') {
      const imageUrl = imageGallery.image_url.trim();
      if (!imageUrl) {
        throw createBadRequest('GALLERY_URL_REQUIRED', 'La URL de la imagen es obligatoria.');
      }
      next.image_url = imageUrl;
    }

    if (imageGallery.categoria_id !== undefined) {
      next.categoria_id = Number(imageGallery.categoria_id);
    }

    try {
      if (Object.keys(next).length > 0) {
        await this.imageGalleryRepository.update(id, next);
      }
      return this.findOne(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkNotFoundCode: 'GALLERY_CATEGORY_NOT_FOUND',
        fkNotFoundMessage: 'La categoría indicada no existe.',
      });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.imageGalleryRepository.delete(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err);
    }
  }
}
