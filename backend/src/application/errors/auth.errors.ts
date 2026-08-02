/**
 * Errores de negocio para el módulo de Autenticación.
 *
 * Capa: APLICACIÓN
 * Cada error representa una violación de una regla de negocio concreta.
 * Todos extienden de `AuthServiceError` para manejo centralizado en el controlador.
 */

/** Clase base para todos los errores del servicio de auth. */
export class AuthServiceError extends Error {
  public readonly code: string;
  public readonly httpStatus: number;

  constructor(message: string, code: string, httpStatus: number = 400) {
    super(message);
    this.name = 'AuthServiceError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

/** Credenciales inválidas (email o contraseña incorrectos). */
export class InvalidCredentialsError extends AuthServiceError {
  constructor() {
    super(
      'El correo electrónico o la contraseña son incorrectos.',
      'INVALID_CREDENTIALS',
      401,
    );
    this.name = 'InvalidCredentialsError';
  }
}

/** El correo del usuario no ha sido verificado. */
export class EmailNotVerifiedError extends AuthServiceError {
  constructor() {
    super(
      'Debes verificar tu correo electrónico antes de iniciar sesión. Revisa tu bandeja de entrada.',
      'EMAIL_NOT_VERIFIED',
      403,
    );
    this.name = 'EmailNotVerifiedError';
  }
}

/** El token (verificación o reset) ha expirado. */
export class TokenExpiredError extends AuthServiceError {
  constructor() {
    super(
      'El enlace ha expirado. Por favor, solicita uno nuevo.',
      'TOKEN_EXPIRED',
      410,
    );
    this.name = 'TokenExpiredError';
  }
}

/** El token proporcionado no existe o es inválido. */
export class InvalidTokenError extends AuthServiceError {
  constructor() {
    super(
      'El enlace es inválido o ya fue utilizado.',
      'INVALID_TOKEN',
      400,
    );
    this.name = 'InvalidTokenError';
  }
}

/** El usuario solicitante no existe en el sistema. */
export class UserNotFoundError extends AuthServiceError {
  constructor() {
    super(
      'No existe una cuenta con ese correo electrónico.',
      'USER_NOT_FOUND',
      404,
    );
    this.name = 'UserNotFoundError';
  }
}

/** La cuenta del usuario está desactivada. */
export class UserInactiveError extends AuthServiceError {
  constructor() {
    super(
      'Tu cuenta ha sido desactivada. Contacta al administrador.',
      'USER_INACTIVE',
      403,
    );
    this.name = 'UserInactiveError';
  }
}

/** La nueva contraseña no cumple con los requisitos de seguridad. */
/** El correo electrónico ya está registrado en el sistema. */
export class UserAlreadyExistsError extends AuthServiceError {
  constructor() {
    super(
      'Ya existe una cuenta registrada con ese correo electrónico.',
      'USER_ALREADY_EXISTS',
      409,
    );
    this.name = 'UserAlreadyExistsError';
  }
}

export class WeakPasswordError extends AuthServiceError {
  constructor() {
    super(
      'La contraseña debe tener al menos 8 caracteres.',
      'WEAK_PASSWORD',
      400,
    );
    this.name = 'WeakPasswordError';
  }
}
