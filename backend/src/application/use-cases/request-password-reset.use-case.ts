/**
 * Caso de Uso: Solicitar Recuperación de Contraseña.
 *
 * Capa: APLICACIÓN
 *
 * Genera un token seguro de un solo uso (1 hora de expiración)
 * y envía el enlace de recuperación al correo registrado.
 *
 * Nota: La respuesta siempre es exitosa (genérica) para no revelar
 * si el email existe en el sistema (protección contra enumeración).
 */
import { randomBytes } from 'crypto';
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { IEmailService } from '../../domain/repositories/IEmailService.js';

/** Duración del token de reset: 1 hora en milisegundos. */
const RESET_TOKEN_TTL_MS = 60 * 60 * 1000;

export interface RequestPasswordResetInput {
  readonly email: string;
  readonly appBaseUrl: string;
}

export class RequestPasswordResetUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly emailService: IEmailService,
  ) {}

  async execute(input: RequestPasswordResetInput): Promise<void> {
    const user = await this.userRepository.findByEmail(input.email);

    // Respuesta genérica: si no existe, salimos silenciosamente
    if (user === null || !user.activo) {
      return;
    }

    // Generar token criptográfico de un solo uso
    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);

    // Persistir token y expiración
    await this.userRepository.updateAuthFields(user.id, {
      tokenResetPassword: token,
      tokenResetPasswordExp: expiresAt,
    });

    // Enviar email con el enlace
    const resetUrl = `${input.appBaseUrl}/auth/reset-password?token=${token}`;
    await this.emailService.sendPasswordResetEmail({
      toEmail: user.email,
      toName: `${user.nombres} ${user.apellidos}`,
      resetUrl,
    });
  }
}
