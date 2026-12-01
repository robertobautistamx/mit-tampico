import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { Usuario } from '../../models/usuarios_entity';
import type { LoginBody, SafeUsuario } from '../../types/usuarios.types';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post('login')
  async login(@Body() body: LoginBody): Promise<SafeUsuario> {
    return this.usuariosService.login(body);
  }

  @Get()
  findAll(): Promise<SafeUsuario[]> {
    return this.usuariosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<SafeUsuario | null> {
    return this.usuariosService.findOne(Number(id));
  }

  @Post()
  create(@Body() usuario: Partial<Usuario>): Promise<SafeUsuario> {
    return this.usuariosService.create(usuario);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() usuario: Partial<Usuario>): Promise<SafeUsuario | null> {
    return this.usuariosService.update(Number(id), usuario);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.usuariosService.remove(Number(id));
  }
}
