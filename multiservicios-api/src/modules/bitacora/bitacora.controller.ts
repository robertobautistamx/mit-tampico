import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { BitacoraService } from './bitacora.service';
import { Bitacora } from '../../models/bitacora_entity';

@Controller('bitacora')
export class BitacoraController {
  constructor(private readonly bitacoraService: BitacoraService) {}

  @Get()
  findAll(): Promise<Bitacora[]> {
    return this.bitacoraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Bitacora | null> {
    return this.bitacoraService.findOne(id);
  }

  @Post()
  create(@Body() bitacora: Partial<Bitacora>): Promise<Bitacora> {
    return this.bitacoraService.create(bitacora);
  }
}
