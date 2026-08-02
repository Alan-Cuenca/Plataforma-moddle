/**
 * Interfaz del repositorio de Usuario para el módulo Auth.
 *
 * Capa: DOMINIO
 * Define el contrato de acceso a datos sin acoplarse a Prisma.
 */

/** Proyección completa de un usuario para operaciones de Auth. */
export interface UserAuth {
  readonly id: number;
  readonly email: string;
  readonly password: string;
  readonly nombres: string;
  readonly apellidos: string;
  readonly rol: string;
  readonly activo: boolean;
  readonly emailVerificado: boolean;
  readonly tokenVerificacion: string | null;
  readonly tokenVerificacionExp: Date | null;
  readonly tokenResetPassword: string | null;
  readonly tokenResetPasswordExp: Date | null;
  readonly refreshToken: string | null;
}

/** Datos mínimos para actualizar campos de auth. */
/** Datos necesarios para crear un nuevo usuario. */
export interface CreateUserPayload {
  readonly cedula: string;
  readonly nombres: string;
  readonly apellidos: string;
  readonly email: string;
  readonly passwordHash: string;
  readonly rol: 'ALUMNO' | 'PROFESOR' | 'ADMIN';
  readonly tokenVerificacion: string;
  readonly tokenVerificacionExp: Date;
}

export interface UserAuthUpdatePayload {
  emailVerificado?: boolean;
  tokenVerificacion?: string | null;
  tokenVerificacionExp?: Date | null;
  tokenResetPassword?: string | null;
  tokenResetPasswordExp?: Date | null;
  refreshToken?: string | null;
}

export interface IUserRepository {
  /**
   * Busca un usuario por su dirección de email.
   * @returns El usuario con sus campos de auth, o `null` si no existe.
   */
  findByEmail(email: string): Promise<UserAuth | null>;

  /**
   * Busca un usuario por su token de verificación de email.
   * @returns El usuario, o `null` si el token no existe.
   */
  findByVerificationToken(token: string): Promise<UserAuth | null>;

  /**
   * Busca un usuario por su token de recuperación de contraseña.
   * @returns El usuario, o `null` si el token no existe.
   */
  findByResetToken(token: string): Promise<UserAuth | null>;

  /**
   * Crea un nuevo usuario en el sistema.
   * @returns El ID del usuario creado.
   */
  create(payload: CreateUserPayload): Promise<number>;

  /**
   * Actualiza los campos de autenticación de un usuario.
   */
  updateAuthFields(userId: number, payload: UserAuthUpdatePayload): Promise<void>;

  /**
   * Actualiza la contraseña de un usuario (hash).
   */
  updatePassword(userId: number, passwordHash: string): Promise<void>;
}
