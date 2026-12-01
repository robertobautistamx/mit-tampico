import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../../models/usuarios_entity';
import type { LoginBody, SafeUsuario } from '../../types/usuarios.types';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly configService: ConfigService,
  ) {}

  private get saltRounds(): number {
    const raw = this.configService.get<string>('BCRYPT_SALT_ROUNDS', '10');
    const parsed = Number.parseInt(String(raw), 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 10;
  }

  private isBcryptHash(value: unknown): value is string {
    if (typeof value !== 'string') return false;
    return /^\$2[aby]\$\d{2}\$/.test(value);
  }

  private async hashPassword(plain: string): Promise<string> {
    return bcrypt.hash(plain, this.saltRounds);
  }

  private toSafeUsuario(user: Usuario): SafeUsuario {
    const safe: Partial<Usuario> = { ...user };
    delete safe.password;
    return safe as SafeUsuario;
  }

  async verifyPasswordAndMigrateIfNeeded(user: Usuario, plain: string): Promise<boolean> {
    const stored = String(user.password ?? '');

    if (!stored) return false;

    if (this.isBcryptHash(stored)) {
      return bcrypt.compare(plain, stored);
    }

    if (stored !== plain) return false;
    try {
      const nextHash = await this.hashPassword(plain);
      await this.usuarioRepository.update(user.id, { password: nextHash });
    } catch {
    }
    return true;
  }

  async login(body: LoginBody): Promise<SafeUsuario> {
    const email = String(body?.email ?? '').trim().toLowerCase();
    const password = String(body?.password ?? '');

    if (!email || !password.trim()) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    const user = await this.findByEmail(email);
    if (!user || !user.activo) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    const ok = await this.verifyPasswordAndMigrateIfNeeded(user, password);
    if (!ok) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    return this.toSafeUsuario(user);
  }

  async findAll(): Promise<SafeUsuario[]> {
    const users = await this.usuarioRepository.find();
    return users.map(user => this.toSafeUsuario(user));
  }

  async findOne(id: number): Promise<SafeUsuario | null> {
    const user = await this.usuarioRepository.findOneBy({ id });
    return user ? this.toSafeUsuario(user) : null;
  }

  findByEmail(email: string): Promise<Usuario | null> {
    return this.usuarioRepository
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .where('usuario.email = :email', { email })
      .getOne();
  }

  async create(usuario: Partial<Usuario>): Promise<SafeUsuario> {
    const normalizedEmail = usuario.email ? String(usuario.email).trim().toLowerCase() : undefined;
    const next: Partial<Usuario> = { ...usuario, email: normalizedEmail };

    if (typeof next.password === 'string' && next.password.trim()) {
      if (!this.isBcryptHash(next.password)) {
        next.password = await this.hashPassword(next.password);
      }
    }

    const nuevo = this.usuarioRepository.create(next);
    const saved = await this.usuarioRepository.save(nuevo);
    return this.toSafeUsuario(saved);
  }

  async update(id: number, usuario: Partial<Usuario>): Promise<SafeUsuario | null> {
    const next: Partial<Usuario> = { ...usuario };

    if (typeof next.email === 'string') {
      next.email = next.email.trim().toLowerCase();
    }

    if (typeof next.password === 'string' && next.password.trim()) {
      if (!this.isBcryptHash(next.password)) {
        next.password = await this.hashPassword(next.password);
      }
    }

    await this.usuarioRepository.update(id, next);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.usuarioRepository.delete(id);
  }
}
