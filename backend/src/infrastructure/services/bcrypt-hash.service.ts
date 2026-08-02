/**
 * Implementación del Servicio de Hashing usando bcryptjs.
 *
 * Capa: INFRAESTRUCTURA
 *
 * Se usa bcryptjs (pure JS) en lugar de bcrypt nativo para máxima
 * portabilidad en contenedores Docker Alpine sin compiladores C++.
 */
import bcrypt from 'bcryptjs';
import type { IHashService } from '../../application/ports/IHashService.js';

const SALT_ROUNDS = 12;

export class BcryptHashService implements IHashService {
  async hash(plainText: string): Promise<string> {
    return bcrypt.hash(plainText, SALT_ROUNDS);
  }

  async compare(plainText: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plainText, hash);
  }
}
