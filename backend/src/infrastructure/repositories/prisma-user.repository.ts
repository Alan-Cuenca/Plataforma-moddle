/**
 * Implementación Prisma del repositorio de Usuario para Auth.
 *
 * Capa: INFRAESTRUCTURA
 */
import type { PrismaClient } from '@prisma/client';
import type {
  IUserRepository,
  UserAuth,
  UserAuthUpdatePayload,
  CreateUserPayload,
} from '../../domain/repositories/IUserRepository.js';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findByEmail(email: string): Promise<UserAuth | null> {
    const user = await this.prisma.usuario.findUnique({
      where: { email },
      select: this.authSelect(),
    });
    return user ?? null;
  }

  async findByVerificationToken(token: string): Promise<UserAuth | null> {
    const user = await this.prisma.usuario.findFirst({
      where: { tokenVerificacion: token },
      select: this.authSelect(),
    });
    return user ?? null;
  }

  async findByResetToken(token: string): Promise<UserAuth | null> {
    const user = await this.prisma.usuario.findFirst({
      where: { tokenResetPassword: token },
      select: this.authSelect(),
    });
    return user ?? null;
  }

  async updateAuthFields(userId: number, payload: UserAuthUpdatePayload): Promise<void> {
    // Build only the defined keys to satisfy exactOptionalPropertyTypes
    const data: Record<string, unknown> = {};
    if (payload.emailVerificado !== undefined) data['emailVerificado'] = payload.emailVerificado;
    if (payload.tokenVerificacion !== undefined) data['tokenVerificacion'] = payload.tokenVerificacion;
    if (payload.tokenVerificacionExp !== undefined) data['tokenVerificacionExp'] = payload.tokenVerificacionExp;
    if (payload.tokenResetPassword !== undefined) data['tokenResetPassword'] = payload.tokenResetPassword;
    if (payload.tokenResetPasswordExp !== undefined) data['tokenResetPasswordExp'] = payload.tokenResetPasswordExp;
    if (payload.refreshToken !== undefined) data['refreshToken'] = payload.refreshToken;

    await this.prisma.usuario.update({
      where: { id: userId },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: data as any,
    });
  }

  async updatePassword(userId: number, passwordHash: string): Promise<void> {
    await this.prisma.usuario.update({
      where: { id: userId },
      data: { password: passwordHash },
    });
  }

  async create(payload: CreateUserPayload): Promise<number> {
    const user = await this.prisma.usuario.create({
      data: {
        cedula: payload.cedula,
        nombres: payload.nombres,
        apellidos: payload.apellidos,
        email: payload.email,
        password: payload.passwordHash,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        rol: payload.rol as any,
        emailVerificado: false,
        tokenVerificacion: payload.tokenVerificacion,
        tokenVerificacionExp: payload.tokenVerificacionExp,
      },
      select: { id: true },
    });
    return user.id;
  }

  /** Selección de campos reutilizable para todas las queries de auth. */
  private authSelect() {
    return {
      id: true,
      email: true,
      password: true,
      nombres: true,
      apellidos: true,
      rol: true,
      activo: true,
      emailVerificado: true,
      tokenVerificacion: true,
      tokenVerificacionExp: true,
      tokenResetPassword: true,
      tokenResetPasswordExp: true,
      refreshToken: true,
    } as const;
  }
}
