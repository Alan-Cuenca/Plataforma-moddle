/**
 * Controlador REST para el módulo de Autenticación.
 *
 * Capa: PRESENTACIÓN
 *
 * Rutas manejadas:
 *   POST /api/auth/login
 *   POST /api/auth/send-verification
 *   GET  /api/auth/verify-email?token=xxx
 *   POST /api/auth/forgot-password
 *   POST /api/auth/reset-password
 *
 * No contiene lógica de negocio. Traduce HTTP ↔ Use Cases.
 */
import type { Request, Response } from 'express';
import type { LoginUseCase } from '../../application/use-cases/login.use-case.js';
import type { SendVerificationEmailUseCase } from '../../application/use-cases/send-verification-email.use-case.js';
import type { VerifyEmailUseCase } from '../../application/use-cases/verify-email.use-case.js';
import type { RequestPasswordResetUseCase } from '../../application/use-cases/request-password-reset.use-case.js';
import type { ResetPasswordUseCase } from '../../application/use-cases/reset-password.use-case.js';
import type { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case.js';
import { AuthServiceError } from '../../application/errors/auth.errors.js';

export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly sendVerificationEmailUseCase: SendVerificationEmailUseCase,
    private readonly verifyEmailUseCase: VerifyEmailUseCase,
    private readonly requestPasswordResetUseCase: RequestPasswordResetUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase,
    private readonly registerUserUseCase: RegisterUserUseCase,
  ) {}

  /** POST /api/auth/login */
  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body as { email: unknown; password: unknown };

      const result = await this.loginUseCase.execute({
        email: String(email ?? ''),
        password: String(password ?? ''),
      });

      // Refresh token en cookie HttpOnly — no visible desde JS del navegador
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env['NODE_ENV'] === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
      });

      res.status(200).json({
        success: true,
        data: {
          accessToken: result.accessToken,
          user: result.user,
        },
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  /** POST /api/auth/send-verification */
  sendVerificationEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body as { email: unknown };
      const appBaseUrl = process.env['APP_BASE_URL'] ?? 'http://localhost:4200';

      await this.sendVerificationEmailUseCase.execute({
        email: String(email ?? ''),
        appBaseUrl,
      });

      // Siempre respuesta genérica (anti-enumeración)
      res.status(200).json({
        success: true,
        message: 'Si el correo existe, recibirás un enlace de verificación en breve.',
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  /** GET /api/auth/verify-email?token=xxx */
  verifyEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const token = String(req.query['token'] ?? '');

      await this.verifyEmailUseCase.execute({ token });

      res.status(200).json({
        success: true,
        message: 'Tu correo ha sido verificado exitosamente. Ya puedes iniciar sesión.',
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  /** POST /api/auth/forgot-password */
  forgotPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body as { email: unknown };
      const appBaseUrl = process.env['APP_BASE_URL'] ?? 'http://localhost:4200';

      await this.requestPasswordResetUseCase.execute({
        email: String(email ?? ''),
        appBaseUrl,
      });

      // Siempre respuesta genérica (anti-enumeración)
      res.status(200).json({
        success: true,
        message: 'Si el correo existe, recibirás un enlace de recuperación en breve.',
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  /** POST /api/auth/reset-password */
  resetPassword = async (req: Request, res: Response): Promise<void> => {
    try {
      const { token, newPassword } = req.body as {
        token: unknown;
        newPassword: unknown;
      };

      await this.resetPasswordUseCase.execute({
        token: String(token ?? ''),
        newPassword: String(newPassword ?? ''),
      });

      res.status(200).json({
        success: true,
        message: 'Contraseña restablecida exitosamente. Ya puedes iniciar sesión.',
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  /** POST /api/auth/register */
  register = async (req: Request, res: Response): Promise<void> => {
    try {
      const { nombres, apellidos, email, password, cedula } = req.body as {
        nombres: unknown;
        apellidos: unknown;
        email: unknown;
        password: unknown;
        cedula?: unknown;
      };

      const appBaseUrl = process.env['APP_BASE_URL'] ?? 'http://localhost:4200';

      await this.registerUserUseCase.execute(
        {
          nombres: String(nombres ?? ''),
          apellidos: String(apellidos ?? ''),
          email: String(email ?? ''),
          password: String(password ?? ''),
          ...(cedula !== undefined ? { cedula: String(cedula) } : {}),
        },
        appBaseUrl,
      );

      res.status(201).json({
        success: true,
        message: 'Cuenta creada exitosamente. Revisa tu correo para verificar tu cuenta.',
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  /** Manejo centralizado de errores del módulo Auth. */
  private handleError(error: unknown, res: Response): void {
    if (error instanceof AuthServiceError) {
      res.status(error.httpStatus).json({
        success: false,
        code: error.code,
        message: error.message,
      });
      return;
    }

    const msg = error instanceof Error ? error.message : 'Error desconocido';
    console.error('[AuthController] Error inesperado:', msg);

    res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Ha ocurrido un error interno en el servidor.',
    });
  }
}
