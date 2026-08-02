/**
 * Caso de Uso: Login de Usuario.
 *
 * Capa: APLICACIÓN
 *
 * Reglas de negocio:
 * 1. El usuario debe existir (buscar por email).
 * 2. La cuenta debe estar activa.
 * 3. El correo debe estar verificado.
 * 4. La contraseña debe coincidir con el hash almacenado.
 * 5. Genera y devuelve un Access Token (JWT corto) y un Refresh Token (JWT largo).
 * 6. Persiste el Refresh Token hasheado en BD.
 */
import { randomBytes } from 'crypto';
import type { IUserRepository } from '../../domain/repositories/IUserRepository.js';
import type { IJwtService } from '../ports/IJwtService.js';
import type { IHashService } from '../ports/IHashService.js';
import {
  InvalidCredentialsError,
  EmailNotVerifiedError,
  UserInactiveError,
} from '../errors/auth.errors.js';

export interface LoginInput {
  readonly email: string;
  readonly password: string;
}

export interface LoginOutput {
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly user: {
    readonly id: number;
    readonly nombres: string;
    readonly apellidos: string;
    readonly email: string;
    readonly rol: string;
  };
}

export class LoginUseCase {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly hashService: IHashService,
    private readonly jwtService: IJwtService,
  ) {}

  async execute(input: LoginInput): Promise<LoginOutput> {
    // 1. Buscar usuario por email
    const user = await this.userRepository.findByEmail(input.email);
    if (user === null) {
      throw new InvalidCredentialsError();
    }

    // 2. Verificar que la cuenta esté activa
    if (!user.activo) {
      throw new UserInactiveError();
    }

    // 3. Verificar que el email esté verificado
    if (!user.emailVerificado) {
      throw new EmailNotVerifiedError();
    }

    // 4. Verificar contraseña
    const passwordMatch = await this.hashService.compare(input.password, user.password);
    if (!passwordMatch) {
      throw new InvalidCredentialsError();
    }

    // 5. Generar tokens
    const accessToken = this.jwtService.signAccessToken({
      sub: user.id,
      email: user.email,
      rol: user.rol,
    });

    const refreshToken = this.jwtService.signRefreshToken({ sub: user.id });

    // 6. Persistir el refresh token (hasheado) en BD
    const refreshTokenHash = await this.hashService.hash(refreshToken);
    await this.userRepository.updateAuthFields(user.id, {
      refreshToken: refreshTokenHash,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        nombres: user.nombres,
        apellidos: user.apellidos,
        email: user.email,
        rol: user.rol,
      },
    };
  }
}
