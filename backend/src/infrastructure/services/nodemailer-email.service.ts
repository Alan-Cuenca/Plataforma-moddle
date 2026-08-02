/**
 * Implementación del Servicio de Email usando Nodemailer.
 *
 * Capa: INFRAESTRUCTURA
 *
 * En modo DESARROLLO: usa Ethereal (fake SMTP) — los emails se capturan
 * en https://ethereal.email y se imprime la URL de preview en consola.
 *
 * En modo PRODUCCIÓN: usa las variables SMTP_HOST, SMTP_PORT, SMTP_USER,
 * SMTP_PASS definidas en el entorno.
 */
import nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import type {
  IEmailService,
  SendVerificationEmailInput,
  SendPasswordResetEmailInput,
} from '../../domain/repositories/IEmailService.js';

export class NodemailerEmailService implements IEmailService {
  private transporter!: Transporter;
  private fromAddress!: string;

  /** Inicialización asíncrona — llamar antes de usar el servicio. */
  async init(): Promise<void> {
    if (process.env['NODE_ENV'] !== 'production') {
      // ── Ethereal: fake SMTP para desarrollo ─────────────────────────
      const testAccount = await nodemailer.createTestAccount();
      this.transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      this.fromAddress = `"EduFlow Dev" <${testAccount.user}>`;
      console.log('📧 Email service: Ethereal (fake SMTP) activo.');
      console.log(`   Usuario: ${testAccount.user}`);
    } else {
      // ── SMTP real para producción ───────────────────────────────────
      this.transporter = nodemailer.createTransport({
        host: process.env['SMTP_HOST'] ?? 'smtp.gmail.com',
        port: Number(process.env['SMTP_PORT'] ?? '587'),
        secure: false,
        auth: {
          user: process.env['SMTP_USER'] ?? '',
          pass: process.env['SMTP_PASS'] ?? '',
        },
      });
      this.fromAddress = `"EduFlow" <${process.env['SMTP_USER'] ?? ''}>`;
    }
  }

  async sendVerificationEmail(input: SendVerificationEmailInput): Promise<void> {
    const info = await this.transporter.sendMail({
      from: this.fromAddress,
      to: input.toEmail,
      subject: '✅ Verifica tu cuenta en EduFlow',
      html: this.buildVerificationEmailHtml(input.toName, input.verificationUrl),
    });

    if (process.env['NODE_ENV'] !== 'production') {
      console.log(`📧 Email de verificación enviado → ${nodemailer.getTestMessageUrl(info)}`);
    }
  }

  async sendPasswordResetEmail(input: SendPasswordResetEmailInput): Promise<void> {
    const info = await this.transporter.sendMail({
      from: this.fromAddress,
      to: input.toEmail,
      subject: '🔐 Recuperación de contraseña — EduFlow',
      html: this.buildPasswordResetEmailHtml(input.toName, input.resetUrl),
    });

    if (process.env['NODE_ENV'] !== 'production') {
      console.log(`📧 Email de reset enviado → ${nodemailer.getTestMessageUrl(info)}`);
    }
  }

  // ── Plantillas de Email ────────────────────────────────────────────

  private buildVerificationEmailHtml(name: string, url: string): string {
    return `
      <!DOCTYPE html>
      <html lang="es">
      <body style="font-family: Inter, Arial, sans-serif; background:#f8fafc; margin:0; padding:24px;">
        <div style="max-width:520px; margin:0 auto; background:#fff; border-radius:12px; padding:40px; box-shadow:0 2px 12px rgba(0,0,0,0.08);">
          <h1 style="color:#3b82f6; font-size:24px; margin-bottom:8px;">Bienvenido/a a EduFlow</h1>
          <p style="color:#64748b; margin-bottom:24px;">Hola <strong>${name}</strong>, confirma tu cuenta haciendo clic en el siguiente enlace:</p>
          <a href="${url}" style="display:inline-block; background:#3b82f6; color:#fff; text-decoration:none; padding:12px 28px; border-radius:8px; font-weight:600; font-size:15px;">
            Verificar mi cuenta
          </a>
          <p style="color:#94a3b8; font-size:13px; margin-top:24px;">Este enlace expira en <strong>24 horas</strong>. Si no creaste esta cuenta, ignora este mensaje.</p>
        </div>
      </body>
      </html>
    `;
  }

  private buildPasswordResetEmailHtml(name: string, url: string): string {
    return `
      <!DOCTYPE html>
      <html lang="es">
      <body style="font-family: Inter, Arial, sans-serif; background:#f8fafc; margin:0; padding:24px;">
        <div style="max-width:520px; margin:0 auto; background:#fff; border-radius:12px; padding:40px; box-shadow:0 2px 12px rgba(0,0,0,0.08);">
          <h1 style="color:#8b5cf6; font-size:24px; margin-bottom:8px;">Recuperar contraseña</h1>
          <p style="color:#64748b; margin-bottom:24px;">Hola <strong>${name}</strong>, recibimos una solicitud para restablecer tu contraseña:</p>
          <a href="${url}" style="display:inline-block; background:#8b5cf6; color:#fff; text-decoration:none; padding:12px 28px; border-radius:8px; font-weight:600; font-size:15px;">
            Restablecer contraseña
          </a>
          <p style="color:#94a3b8; font-size:13px; margin-top:24px;">Este enlace expira en <strong>1 hora</strong>. Si no solicitaste esto, ignora este mensaje.</p>
        </div>
      </body>
      </html>
    `;
  }
}
