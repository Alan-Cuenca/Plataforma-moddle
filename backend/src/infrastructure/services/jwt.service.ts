/**
 * Implementación del Servicio JWT usando jsonwebtoken.
 *
 * Capa: INFRAESTRUCTURA
 *
 * Access Token: 15 minutos.
 * Refresh Token: 7 días.
 * Secret leído desde variable de entorno JWT_SECRET.
 */
import jwt from 'jsonwebtoken';
import type { IJwtService, JwtPayload as AppJwtPayload } from '../../application/ports/IJwtService.js';

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = '7d';

export class JwtService implements IJwtService {
  private readonly secret: string;

  constructor() {
    const secret = process.env['JWT_SECRET'];
    if (!secret) {
      throw new Error('JWT_SECRET environment variable is not defined.');
    }
    this.secret = secret;
  }

  signAccessToken(payload: AppJwtPayload): string {
    return jwt.sign(payload, this.secret, { expiresIn: ACCESS_TOKEN_TTL });
  }

  signRefreshToken(payload: Pick<AppJwtPayload, 'sub'>): string {
    return jwt.sign(payload, this.secret, { expiresIn: REFRESH_TOKEN_TTL });
  }

  verify(token: string): AppJwtPayload {
    return jwt.verify(token, this.secret) as unknown as AppJwtPayload;
  }
}
