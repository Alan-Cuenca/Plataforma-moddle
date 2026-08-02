/**
 * Caso de Uso: Enviar Email de Verificación de Cuenta.
 *
 * Capa: APLICACIÓN
 *
 * Genera un token criptográfico seguro, lo almacena con fecha de expiración
 * (24 horas) y envía el enlace de verificación al correo del usuario.
 *
 * Puede usarse tanto en el registro inicial como para reenviar el email.
 */
import { randomBytes } from 'crypto';
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { IEmailService } from '../../domain/repositories/IEmailService.js';
import { UserNotFoundError } from '../errors/auth.errors.js';

/** Duración del token de verificación: 24 horas en milisegundos. */
const VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

export interface SendVerificationEmailInput {
  readonly email: string;
  /** URL base del frontend, ej: "http://localhost:4200" */
  readonly appBaseUrl: string;
}

export class SendVerificationEmailUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly emailService: IEmailService,
  ) {}

  async execute(input: SendVerificationEmailInput): Promise<void> {
    // 1. Verificar que el usuario existe
    const user = await this.userRepository.findByEmail(input.email);
    if (user === null) {
      // Respuesta genérica: no revelar si el email existe o no
      return;
    }

    // 2. Generar token criptográfico de un solo uso
    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS);

    // 3. Persistir token y expiración
    await this.userRepository.updateAuthFields(user.id, {
      tokenVerificacion: token,
      tokenVerificacionExp: expiresAt,
    });

    // 4. Enviar email con el enlace
    const verificationUrl = `${input.appBaseUrl}/auth/verify-email?token=${token}`;
    await this.emailService.sendVerificationEmail({
      toEmail: user.email,
      toName: `${user.nombres} ${user.apellidos}`,
      verificationUrl,
    });
  }
}
