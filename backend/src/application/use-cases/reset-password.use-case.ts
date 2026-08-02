/**
 * Caso de Uso: Restablecer Contraseña con Token.
 *
 * Capa: APLICACIÓN
 *
 * Valida el token de recuperación, verifica su expiración,
 * hashea la nueva contraseña y la persiste. Limpia el token usado.
 */
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { IHashService } from '../ports/IHashService.js';
import {
  InvalidTokenError,
  TokenExpiredError,
  WeakPasswordError,
} from '../errors/auth.errors.js';

const MIN_PASSWORD_LENGTH = 8;

export interface ResetPasswordInput {
  readonly token: string;
  readonly newPassword: string;
}

export class ResetPasswordUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly hashService: IHashService,
  ) {}

  async execute(input: ResetPasswordInput): Promise<void> {
    // 1. Validar longitud mínima
    if (input.newPassword.length < MIN_PASSWORD_LENGTH) {
      throw new WeakPasswordError();
    }

    // 2. Buscar usuario por token de reset
    const user = await this.userRepository.findByResetToken(input.token);
    if (user === null) {
      throw new InvalidTokenError();
    }

    // 3. Verificar expiración del token
    if (user.tokenResetPasswordExp === null || user.tokenResetPasswordExp < new Date()) {
      throw new TokenExpiredError();
    }

    // 4. Hashear nueva contraseña
    const passwordHash = await this.hashService.hash(input.newPassword);

    // 5. Actualizar contraseña y limpiar token de reset
    await this.userRepository.updatePassword(user.id, passwordHash);
    await this.userRepository.updateAuthFields(user.id, {
      tokenResetPassword: null,
      tokenResetPasswordExp: null,
      refreshToken: null, // Invalidar sesiones activas
    });
  }
}
