import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { buildContactoEmailHtml, sanitizeHeaderValue } from '../../utils/emailTemplates';

@Injectable()
export class ContactoService {
  private readonly logger = new Logger(ContactoService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('SMTP_HOST', 'smtp.gmail.com');
    const port = Number(this.configService.get('SMTP_PORT', 465));
    const user = (this.configService.get<string>('SMTP_USER') || '').trim();
    const pass = (this.configService.get<string>('SMTP_PASS') || '').replace(/\s+/g, '');

    this.transporter = nodemailer.createTransport({
      host: host.includes('gmail') ? 'smtp.gmail.com' : host,
      port: 465,
      secure: true,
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

  async enviarMensaje(nombre: string, email: string, telefono: string, mensaje?: string): Promise<boolean> {
    const to = (this.configService.get<string>('SMTP_TO') || '').trim();
    const user = (this.configService.get<string>('SMTP_USER') || '').trim();
    const pass = (this.configService.get<string>('SMTP_PASS') || '').replace(/\s+/g, '');
    const from = this.configService.get<string>('SMTP_FROM', `"Contacto MIT Tampico" <${user}>`);
    const resendApiKey = (this.configService.get<string>('RESEND_API_KEY') || '').trim();

    const safeSubjectNombre = sanitizeHeaderValue(nombre);
    const htmlContent = buildContactoEmailHtml(nombre, email, telefono, mensaje);

    // Si se configuró RESEND_API_KEY en Railway, se usa Resend API vía HTTPS (Puerto 443 - NUNCA bloqueado)
    if (resendApiKey) {
      try {
        const targetEmail = to || user;
        if (!targetEmail) {
          throw new Error('Falta configurar la variable SMTP_TO o SMTP_USER en las variables de entorno.');
        }

        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'MIT Tampico <onboarding@resend.dev>',
            to: [targetEmail],
            subject: `Nuevo contacto: ${safeSubjectNombre}`,
            html: htmlContent,
          }),
        });

        const resData = await resendRes.json().catch(() => ({}));
        if (!resendRes.ok) {
          throw new Error(resData.message || resData.error || 'Fallo al enviar correo con Resend API');
        }

        this.logger.log(`Mensaje de contacto enviado con éxito (Resend) de ${email}`);
        return true;
      } catch (err: any) {
        this.logger.error('Error enviando con Resend API:', err);
        throw new InternalServerErrorException(`Error Resend: ${err.message || err}`);
      }
    }

    if (!to || !user || !pass) {
      this.logger.error('La configuración SMTP está incompleta en las variables de entorno.');
      throw new InternalServerErrorException('Faltan configurar las variables SMTP_USER, SMTP_PASS o SMTP_TO en las variables de entorno.');
    }

    try {
      const sendPromise = this.transporter.sendMail({
        from: from,
        to: to,
        subject: `Nuevo contacto: ${safeSubjectNombre}`,
        text: `Nuevo contacto de: ${nombre}\nEmail: ${email}\nTeléfono: ${telefono}\nMensaje: ${mensaje || 'Sin mensaje adicional.'}`,
        html: htmlContent,
      });

      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          reject(new Error('Railway bloqueó la salida por puerto SMTP 465 (10s timeout). Te recomendamos usar RESEND_API_KEY o solicitar des-bloqueo a Railway.'));
        }, 10000);
      });

      await Promise.race([sendPromise, timeoutPromise]);

      this.logger.log(`Mensaje de contacto enviado con éxito de ${email}`);
      return true;
    } catch (error: any) {
      this.logger.error('Error al enviar correo SMTP:', error);
      const detail = error?.message ? `: ${error.message}` : '';
      throw new InternalServerErrorException(`Error SMTP${detail}`);
    }
  }
}
