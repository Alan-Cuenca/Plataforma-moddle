/**
 * Caso de Uso: Verificar Email con Token.
 *
 * Capa: APLICACIÓN
 *
 * Procesa el token recibido por URL, valida su existencia y expiración,
 * y activa la cuenta del usuario marcando `emailVerificado = true`.
 */
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import { InvalidTokenError, TokenExpiredError } from '../errors/auth.errors.js';

export interface VerifyEmailInput {
  readonly token: string;
}

export class VerifyEmailUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: VerifyEmailInput): Promise<void> {
    // 1. Buscar usuario por token
    const user = await this.userRepository.findByVerificationToken(input.token);
    if (user === null) {
      throw new InvalidTokenError();
    }

    // 2. Verificar expiración
    if (user.tokenVerificacionExp === null || user.tokenVerificacionExp < new Date()) {
      throw new TokenExpiredError();
    }

    // 3. Activar cuenta y limpiar token
    await this.userRepository.updateAuthFields(user.id, {
      emailVerificado: true,
      tokenVerificacion: null,
      tokenVerificacionExp: null,
    });
  }
}
