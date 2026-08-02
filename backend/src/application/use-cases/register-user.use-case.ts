/**
 * Caso de Uso: Registro de Nuevo Usuario.
 *
 * Capa: APLICACIÓN
 *
 * Flujo:
 * 1. Validar datos de entrada (contraseña fuerte).
 * 2. Verificar que el email no esté registrado (UserAlreadyExistsError).
 * 3. Generar token de verificación criptográfico.
 * 4. Hashear la contraseña con bcrypt.
 * 5. Crear el usuario en BD con estado emailVerificado=false.
 * 6. Enviar email de verificación al correo registrado.
 *
 * Regla de negocio: todo usuario auto-registrado recibe el rol ALUMNO.
 */
import { randomBytes } from 'crypto';
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { IEmailService } from '../../domain/repositories/IEmailService.js';
import type { IHashService } from '../ports/IHashService.js';
import {
  UserAlreadyExistsError,
  WeakPasswordError,
} from '../errors/auth.errors.js';

/** Duración del token de verificación: 24 horas. */
const VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

/** Contraseña mínima: 8 chars, al menos 1 letra y 1 número. */
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

export interface RegisterUserInput {
  readonly nombres: string;
  readonly apellidos: string;
  readonly email: string;
  readonly password: string;
  /** Cédula / número de identificación — opcional en el formulario pero requerido en BD. */
  readonly cedula?: string;
}

export class RegisterUserUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly hashService: IHashService,
    private readonly emailService: IEmailService,
  ) {}

  async execute(input: RegisterUserInput, appBaseUrl: string): Promise<void> {
    // 1. Validar contraseña fuerte
    if (!PASSWORD_REGEX.test(input.password)) {
      throw new WeakPasswordError();
    }

    // 2. Verificar que el email no esté registrado
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing !== null) {
      throw new UserAlreadyExistsError();
    }

    // 3. Generar token de verificación
    const token = randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS);

    // 4. Hashear contraseña
    const passwordHash = await this.hashService.hash(input.password);

    // 5. Crear usuario — cedula se genera automáticamente si no se provee
    const cedula = input.cedula ?? `REG-${Date.now()}`;
    const userId = await this.userRepository.create({
      cedula,
      nombres: input.nombres,
      apellidos: input.apellidos,
      email: input.email,
      passwordHash,
      rol: 'ALUMNO',
      tokenVerificacion: token,
      tokenVerificacionExp: expiresAt,
    });

    // 6. Enviar email de verificación
    const verificationUrl = `${appBaseUrl}/auth/verify-email?token=${token}`;
    await this.emailService.sendVerificationEmail({
      toEmail: input.email,
      toName: `${input.nombres} ${input.apellidos}`,
      verificationUrl,
    });

    void userId; // ID disponible para usos futuros (ej. auditoría)
  }
}
