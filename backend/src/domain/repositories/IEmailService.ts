/**
 * Port (interfaz) del Servicio de Email.
 *
 * Capa: DOMINIO
 *
 * Define el contrato para enviar correos sin acoplarse a ninguna
 * implementación concreta (Nodemailer, SendGrid, mock, etc.).
 * La implementación concreta vive en la capa de Infraestructura.
 */

export interface SendVerificationEmailInput {
  readonly toEmail: string;
  readonly toName: string;
  readonly verificationUrl: string;
}

export interface SendPasswordResetEmailInput {
  readonly toEmail: string;
  readonly toName: string;
  readonly resetUrl: string;
}

export interface IEmailService {
  /**
   * Envía un correo de verificación de cuenta con el enlace de activación.
   */
  sendVerificationEmail(input: SendVerificationEmailInput): Promise<void>;

  /**
   * Envía un correo de recuperación de contraseña con el enlace de reset.
   */
  sendPasswordResetEmail(input: SendPasswordResetEmailInput): Promise<void>;
}
