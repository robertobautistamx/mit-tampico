import { Controller, Post, Body } from '@nestjs/common';
import { ContactoService } from './contacto.service';
import type { ContactoBody } from '../../types/contacto.types';
import { createBadRequest } from '../../utils/dbErrorMapper';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Controller('contacto')
export class ContactoController {
  constructor(private readonly contactoService: ContactoService) {}

  @Post()
  async enviarContacto(@Body() body: ContactoBody) {
    const nombre = String(body?.nombre ?? '').trim();
    const email = String(body?.email ?? '').trim().toLowerCase();
    const telefono = String(body?.telefono ?? '').trim();
    const mensaje = String(body?.mensaje ?? '').trim();

    if (!nombre || nombre.length > 120) {
      throw createBadRequest('CONTACT_NAME_REQUIRED', 'El nombre es requerido.');
    }
    if (!email || !EMAIL_REGEX.test(email) || email.length > 150) {
      throw createBadRequest('CONTACT_EMAIL_INVALID', 'El correo electrónico es inválido.');
    }
    if (!telefono || telefono.length > 30) {
      throw createBadRequest('CONTACT_PHONE_REQUIRED', 'El teléfono es requerido.');
    }
    if (mensaje.length > 2500) {
      throw createBadRequest('CONTACT_MESSAGE_TOO_LONG', 'El mensaje excede el límite permitido.');
    }

    const success = await this.contactoService.enviarMensaje(nombre, email, telefono, mensaje);
    return {
      success,
      code: 'CONTACT_SENT',
      message: 'Mensaje de contacto enviado con éxito.',
    };
  }
}
