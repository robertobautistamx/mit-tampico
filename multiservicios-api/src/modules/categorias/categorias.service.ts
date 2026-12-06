import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from '../../models/categorias_entity';
import { createBadRequest, mapTypeOrmError } from '../../utils/dbErrorMapper';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}

  findAll(): Promise<Categoria[]> {
    return this.categoriaRepository.find();
  }

  findOne(id: number): Promise<Categoria | null> {
    return this.categoriaRepository.findOneBy({ id });
  }

  async create(categoria: Partial<Categoria>): Promise<Categoria> {
    const nombre = String(categoria.nombre ?? '').trim();
    if (!nombre) {
      throw createBadRequest('CATEGORY_NAME_REQUIRED', 'El nombre de la categoría es obligatorio.');
    }

    try {
      const nuevo = this.categoriaRepository.create({ nombre });
      return await this.categoriaRepository.save(nuevo);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        duplicateCode: 'CATEGORY_ALREADY_EXISTS',
        duplicateMessage: 'Ya existe una categoría con ese nombre.',
      });
    }
  }

  async update(id: number, categoria: Partial<Categoria>): Promise<Categoria | null> {
    const nombre = String(categoria.nombre ?? '').trim();
    if (!nombre) {
      throw createBadRequest('CATEGORY_NAME_REQUIRED', 'El nombre de la categoría es obligatorio.');
    }

    try {
      await this.categoriaRepository.update(id, { nombre });
      return this.findOne(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        duplicateCode: 'CATEGORY_ALREADY_EXISTS',
        duplicateMessage: 'Ya existe una categoría con ese nombre.',
      });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.categoriaRepository.delete(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkReferencedCode: 'CATEGORY_IN_USE',
        fkReferencedMessage: 'No se puede eliminar la categoría porque tiene registros asociados.',
      });
    }
  }
}
