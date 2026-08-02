/**
 * Port: Servicio de Hashing (bcrypt).
 *
 * Capa: APLICACIÓN (port — interfaz que implementa Infraestructura)
 */

export interface IHashService {
  /** Genera el hash de una cadena de texto. */
  hash(plainText: string): Promise<string>;

  /** Compara texto plano contra un hash almacenado. */
  compare(plainText: string, hash: string): Promise<boolean>;
}
