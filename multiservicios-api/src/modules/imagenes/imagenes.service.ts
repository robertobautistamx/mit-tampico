import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Imagen } from '../../models/imagenes_entity';
import { createBadRequest, mapTypeOrmError } from '../../utils/dbErrorMapper';

@Injectable()
export class ImagenesService {
  constructor(
    @InjectRepository(Imagen)
    private readonly imagenRepository: Repository<Imagen>,
  ) {}

  findAll(): Promise<Imagen[]> {
    return this.imagenRepository.find();
  }

  findOne(id: number): Promise<Imagen | null> {
    return this.imagenRepository.findOneBy({ id });
  }

  async create(imagen: Partial<Imagen>): Promise<Imagen> {
    const url = String(imagen.url ?? '').trim();
    if (!url) {
      throw createBadRequest('IMAGE_URL_REQUIRED', 'La URL de la imagen es obligatoria.');
    }

    try {
      const nuevo = this.imagenRepository.create({
        url,
        producto_id: imagen.producto_id ?? undefined,
      });
      return await this.imagenRepository.save(nuevo);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkNotFoundCode: 'IMAGE_PRODUCT_NOT_FOUND',
        fkNotFoundMessage: 'El producto asociado a la imagen no existe.',
      });
    }
  }

  async update(id: number, imagen: Partial<Imagen>): Promise<Imagen | null> {
    const next: Partial<Imagen> = {};

    if (typeof imagen.url === 'string') {
      const url = imagen.url.trim();
      if (!url) {
        throw createBadRequest('IMAGE_URL_REQUIRED', 'La URL de la imagen es obligatoria.');
      }
      next.url = url;
    }

    if (imagen.producto_id !== undefined) {
      next.producto_id = imagen.producto_id;
    }

    try {
      if (Object.keys(next).length > 0) {
        await this.imagenRepository.update(id, next);
      }
      return this.findOne(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkNotFoundCode: 'IMAGE_PRODUCT_NOT_FOUND',
        fkNotFoundMessage: 'El producto asociado a la imagen no existe.',
      });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.imagenRepository.delete(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err);
    }
  }
}
