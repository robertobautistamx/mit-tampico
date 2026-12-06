import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../../models/usuarios_entity';
import type { LoginBody, SafeUsuario } from '../../types/usuarios.types';
import { createBadRequest, mapTypeOrmError } from '../../utils/dbErrorMapper';
import * as bcrypt from 'bcryptjs';

const VALID_ROLES = new Set(['admin', 'empleado']);

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger(UsuariosService.name);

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

  private throwInvalidCredentials(): never {
    throw new UnauthorizedException({
      statusCode: 401,
      code: 'AUTH_INVALID_CREDENTIALS',
      message: 'Credenciales inválidas.',
    });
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
    } catch (err: unknown) {
      this.logger.warn(
        `Failed to migrate plaintext password hash for user ${user.id}: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }
    return true;
  }

  async login(body: LoginBody): Promise<SafeUsuario> {
    const email = String(body?.email ?? '').trim().toLowerCase();
    const password = String(body?.password ?? '');

    if (!email || !password.trim()) {
      this.throwInvalidCredentials();
    }

    const user = await this.findByEmail(email);
    if (!user || !user.activo) {
      this.throwInvalidCredentials();
    }

    const ok = await this.verifyPasswordAndMigrateIfNeeded(user, password);
    if (!ok) {
      this.throwInvalidCredentials();
    }

    return this.toSafeUsuario(user);
  }

  async findAll(): Promise<SafeUsuario[]> {
    const users = await this.usuarioRepository.find();
    return users.map((user) => this.toSafeUsuario(user));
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
    const nombre = String(usuario.nombre ?? '').trim();
    const normalizedEmail = String(usuario.email ?? '').trim().toLowerCase();
    const rawPassword = typeof usuario.password === 'string' ? usuario.password.trim() : '';
    const rol = usuario.rol ?? 'empleado';

    if (!nombre || !normalizedEmail || !rawPassword) {
      throw createBadRequest('USER_FIELDS_REQUIRED', 'Completa todos los campos obligatorios.');
    }
    if (!VALID_ROLES.has(rol)) {
      throw createBadRequest('USER_INVALID_ROLE', 'El rol especificado no es válido.');
    }

    const hashedPassword = this.isBcryptHash(rawPassword)
      ? rawPassword
      : await this.hashPassword(rawPassword);

    try {
      const nuevo = this.usuarioRepository.create({
        nombre,
        email: normalizedEmail,
        password: hashedPassword,
        rol,
        activo: usuario.activo ?? true,
      });
      const saved = await this.usuarioRepository.save(nuevo);
      return this.toSafeUsuario(saved);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        duplicateCode: 'USER_EMAIL_EXISTS',
        duplicateMessage: 'Ya existe un usuario registrado con ese correo electrónico.',
      });
    }
  }

  async update(id: number, usuario: Partial<Usuario>): Promise<SafeUsuario | null> {
    const next: Partial<Usuario> = {};

    if (typeof usuario.nombre === 'string') {
      const trimmed = usuario.nombre.trim();
      if (!trimmed) {
        throw createBadRequest('USER_NAME_REQUIRED', 'El nombre del usuario es obligatorio.');
      }
      next.nombre = trimmed;
    }

    if (typeof usuario.email === 'string') {
      const normalized = usuario.email.trim().toLowerCase();
      if (!normalized) {
        throw createBadRequest('USER_EMAIL_REQUIRED', 'El correo electrónico es obligatorio.');
      }
      next.email = normalized;
    }

    if (usuario.rol !== undefined) {
      if (!VALID_ROLES.has(usuario.rol)) {
        throw createBadRequest('USER_INVALID_ROLE', 'El rol especificado no es válido.');
      }
      next.rol = usuario.rol;
    }

    if (typeof usuario.activo === 'boolean') {
      next.activo = usuario.activo;
    }

    const rawPassword = typeof usuario.password === 'string' ? usuario.password.trim() : '';
    if (rawPassword) {
      next.password = this.isBcryptHash(rawPassword)
        ? rawPassword
        : await this.hashPassword(rawPassword);
    }

    try {
      if (Object.keys(next).length > 0) {
        await this.usuarioRepository.update(id, next);
      }
      return this.findOne(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        duplicateCode: 'USER_EMAIL_EXISTS',
        duplicateMessage: 'Ya existe un usuario registrado con ese correo electrónico.',
      });
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.usuarioRepository.delete(id);
    } catch (err: unknown) {
      throw mapTypeOrmError(err, {
        fkReferencedCode: 'USER_HAS_RELATIONS',
        fkReferencedMessage: 'No se puede eliminar el usuario porque tiene registros asociados.',
      });
    }
  }
}
