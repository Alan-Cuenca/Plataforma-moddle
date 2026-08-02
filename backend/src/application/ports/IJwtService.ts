/**
 * Port: Servicio de JWT.
 *
 * Capa: APLICACIÓN (port — interfaz que implementa Infraestructura)
 */

export interface JwtPayload {
  sub: number;
  email?: string;
  rol?: string;
}

export interface IJwtService {
  /** Genera un Access Token de vida corta (15 minutos). */
  signAccessToken(payload: JwtPayload): string;

  /** Genera un Refresh Token de vida larga (7 días). */
  signRefreshToken(payload: Pick<JwtPayload, 'sub'>): string;

  /** Verifica y decodifica un token. Lanza error si es inválido/expirado. */
  verify(token: string): JwtPayload;
}
