import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bitacora } from '../../models/bitacora_entity';
import { createBadRequest, mapTypeOrmError } from '../../utils/dbErrorMapper';

@Injectable()
export class BitacoraService {
  constructor(
    @InjectRepository(Bitacora)
    private readonly bitacoraRepository: Repository<Bitacora>,
  ) {}

  findAll(): Promise<Bitacora[]> {
    return this.bitacoraRepository.find({
      relations: { usuario: true },
      order: { fecha: 'DESC' },
    });
  }

  findOne(id: number): Promise<Bitacora | null> {
    return this.bitacoraRepository.findOne({
      where: { id },
      relations: { usuario: true },
    });
  }

  async create(bitacora: Partial<Bitacora>): Promise<Bitacora> {
    const accion = String(bitacora.accion ?? '').trim();
    if (!accion) {
      throw createBadRequest('BITACORA_ACTION_REQUIRED', 'La acción de bitácora es obligatoria.');
    }

    try {
      const nuevo = this.bitacoraRepository.create({
        usuario_id: bitacora.usuario_id ?? undefined,
        accion,
        descripcion: bitacora.descripcion ?? undefined,
        tabla_afectada: bitacora.tabla_afectada ?? undefined,
        registro_id: bitacora.registro_id ?? undefined,
      });
      return await this.bitacoraRepository.save(nuevo);
    } catch (err: unknown) {
      throw mapTypeOrmError(err);
    }
  }
}
