import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { buildContactoEmailHtml, sanitizeHeaderValue } from '../../utils/emailTemplates';
import { createInternalError } from '../../utils/dbErrorMapper';

interface ResendApiResponse {
  message?: string;
  error?: string;
}

@Injectable()
export class ContactoService {
  private readonly logger = new Logger(ContactoService.name);
  private readonly transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('SMTP_HOST', 'smtp.gmail.com');
    const port = Number(this.configService.get('SMTP_PORT', 465));
    const resolvedPort = Number.isFinite(port) && port > 0 ? port : 465;
    const user = (this.configService.get<string>('SMTP_USER') || '').trim();
    const pass = (this.configService.get<string>('SMTP_PASS') || '').replace(/\s+/g, '');

    this.transporter = nodemailer.createTransport({
      host: host.includes('gmail') ? 'smtp.gmail.com' : host,
      port: resolvedPort,
      secure: resolvedPort === 465,
      auth: {
        user,
        pass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
      tls: {
        rejectUnauthorized: true,
      },
    });
  }

  async enviarMensaje(
    nombre: string,
    email: string,
    telefono: string,
    mensaje?: string,
  ): Promise<boolean> {
    const to = (this.configService.get<string>('SMTP_TO') || '').trim();
    const user = (this.configService.get<string>('SMTP_USER') || '').trim();
    const pass = (this.configService.get<string>('SMTP_PASS') || '').replace(/\s+/g, '');
    const from = this.configService.get<string>('SMTP_FROM', `"Contacto MIT Tampico" <${user}>`);
    const resendApiKey = (this.configService.get<string>('RESEND_API_KEY') || '').trim();

    const safeSubjectNombre = sanitizeHeaderValue(nombre);
    const htmlContent = buildContactoEmailHtml(nombre, email, telefono, mensaje);

    if (resendApiKey) {
      try {
        const targetEmail = to || user;
        if (!targetEmail) {
          throw new Error('Missing SMTP_TO or SMTP_USER environment variable');
        }

        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'MIT Tampico <onboarding@resend.dev>',
            to: [targetEmail],
            subject: `Nuevo contacto: ${safeSubjectNombre}`,
            html: htmlContent,
          }),
        });

        const resData = (await resendRes.json().catch(() => ({}))) as ResendApiResponse;
        if (!resendRes.ok) {
          throw new Error(resData.message || resData.error || 'Resend API request failed');
        }

        this.logger.log(`Contact email sent via Resend from ${email}`);
        return true;
      } catch (err: unknown) {
        const detail = err instanceof Error ? err.message : String(err);
        this.logger.error(`Resend email delivery failed: ${detail}`);
        throw createInternalError(
          'CONTACT_DELIVERY_ERROR',
          'No se pudo enviar el mensaje en este momento. Intente más tarde.',
        );
      }
    }

    if (!to || !user || !pass) {
      this.logger.error('Incomplete SMTP configuration in environment variables.');
      throw createInternalError(
        'CONTACT_DELIVERY_ERROR',
        'El servicio de correo no está disponible en este momento.',
      );
    }

    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    try {
      const sendPromise = this.transporter.sendMail({
        from,
        to,
        subject: `Nuevo contacto: ${safeSubjectNombre}`,
        text: `Nuevo contacto de: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono}\nMensaje: ${mensaje || 'Sin mensaje adicional.'}`,
        html: htmlContent,
      });

      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutHandle = setTimeout(() => {
          reject(new Error('SMTP connection timeout after 10s'));
        }, 10000);
      });

      await Promise.race([sendPromise, timeoutPromise]);

      this.logger.log(`Contact email sent via SMTP from ${email}`);
      return true;
    } catch (error: unknown) {
      const detail = error instanceof Error ? error.message : String(error);
      this.logger.error(`SMTP email delivery failed: ${detail}`);
      throw createInternalError(
        'CONTACT_DELIVERY_ERROR',
        'No se pudo enviar el mensaje en este momento. Intente más tarde.',
      );
    } finally {
      if (timeoutHandle) {
        clearTimeout(timeoutHandle);
      }
    }
  }
}
