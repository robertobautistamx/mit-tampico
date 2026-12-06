import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '../../models/productos_entity';
import { createBadRequest, mapTypeOrmError } from '../../utils/dbErrorMapper';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  findAll(): Promise<Producto[]> {
    return this.productoRepository.find();
  }

  findOne(id: number): Promise<Producto | null> {
    return this.productoRepository.findOneBy({ id });
  }

  async create(producto: Partial<Producto>): Promise<Producto> {
    const nombre = String(producto.nombre ?? '').trim();
    if (!nombre) {
      throw createBadRequest('PRODUCT_NAME_REQUIRED', 'El nombre del producto es obligatorio.');
    }

    const precio = Number(producto.precio ?? 0);
    const stock = Number(producto.stock ?? 0);

    if (!Number.isFinite(precio) || precio < 0) {
      throw createBadRequest('PRODUCT_INVALID_PRICE', 'El precio del producto no es válido.');
    }
    if (!Number.isInteger(stock) || stock < 0) {
      throw createBadRequest('PRODUCT_INVALID_STOCK', 'El stock del producto no es válido.');
    }

    try {
      const nuevo = this.productoRepository.create({
        nombre,
        descripcion: producto.descripcion ?? '',
        precio,
        stock,
        activo: producto.activo ?? true,
        categoria_id: producto.categoria_id ?? undefined,
      });
      return await this.productoRepository.save(nuevo);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkNotFoundCode: 'PRODUCT_CATEGORY_NOT_FOUND',
        fkNotFoundMessage: 'La categoría indicada no existe.',
        fkReferencedCode: 'PRODUCT_HAS_RELATIONS',
        fkReferencedMessage: 'No se puede eliminar el producto porque tiene registros relacionados.',
      });
    }
  }

  async update(id: number, producto: Partial<Producto>): Promise<Producto | null> {
    const next: Partial<Producto> = {};

    if (typeof producto.nombre === 'string') {
      const trimmed = producto.nombre.trim();
      if (!trimmed) {
        throw createBadRequest('PRODUCT_NAME_REQUIRED', 'El nombre del producto es obligatorio.');
      }
      next.nombre = trimmed;
    }

    if (producto.descripcion !== undefined) {
      next.descripcion = String(producto.descripcion);
    }

    if (producto.precio !== undefined) {
      const precio = Number(producto.precio);
      if (!Number.isFinite(precio) || precio < 0) {
        throw createBadRequest('PRODUCT_INVALID_PRICE', 'El precio del producto no es válido.');
      }
      next.precio = precio;
    }

    if (producto.stock !== undefined) {
      const stock = Number(producto.stock);
      if (!Number.isInteger(stock) || stock < 0) {
        throw createBadRequest('PRODUCT_INVALID_STOCK', 'El stock del producto no es válido.');
      }
      next.stock = stock;
    }

    if (typeof producto.activo === 'boolean') {
      next.activo = producto.activo;
    }

    if (producto.categoria_id !== undefined) {
      next.categoria_id = producto.categoria_id;
    }

    try {
      if (Object.keys(next).length > 0) {
        await this.productoRepository.update(id, next);
      }
      return this.findOne(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkNotFoundCode: 'PRODUCT_CATEGORY_NOT_FOUND',
        fkNotFoundMessage: 'La categoría indicada no existe.',
      });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.productoRepository.delete(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkReferencedCode: 'PRODUCT_HAS_RELATIONS',
        fkReferencedMessage: 'No se puede eliminar el producto porque tiene registros relacionados.',
      });
    }
  }
}
