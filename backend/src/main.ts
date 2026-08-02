/**
 * ═══════════════════════════════════════════════════════════════
 * Composition Root — Punto de entrada de la aplicación.
 *
 * Este es el ÚNICO archivo donde se mezclan todas las capas.
 * Aquí se realiza la inyección manual de dependencias (Poor Man's DI).
 *
 * Flujo:
 *   1. Inicializar infraestructura (Prisma Client, Email Service).
 *   2. Instanciar repositorios concretos (Infraestructura).
 *   3. Instanciar servicios / casos de uso (Aplicación).
 *   4. Instanciar controladores (Presentación).
 *   5. Configurar Express con middlewares y rutas.
 *   6. Levantar el servidor HTTP.
 * ═══════════════════════════════════════════════════════════════
 */
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

// ── Infraestructura ─────────────────────────────────────────────
import { prisma } from './infrastructure/database/prisma.client.js';
import { PrismaAlumnoRepository } from './infrastructure/repositories/prisma-alumno.repository.js';
import { PrismaMateriaRepository } from './infrastructure/repositories/prisma-materia.repository.js';
import { PrismaMatriculaRepository } from './infrastructure/repositories/prisma-matricula.repository.js';
import { PrismaUserRepository } from './infrastructure/repositories/prisma-user.repository.js';
import { JwtService } from './infrastructure/services/jwt.service.js';
import { BcryptHashService } from './infrastructure/services/bcrypt-hash.service.js';
import { NodemailerEmailService } from './infrastructure/services/nodemailer-email.service.js';

// ── Aplicación (Casos de Uso) ───────────────────────────────────
import { MatricularAlumnoService } from './application/services/matricular-alumno.service.js';
import { LoginUseCase } from './application/use-cases/login.use-case.js';
import { SendVerificationEmailUseCase } from './application/use-cases/send-verification-email.use-case.js';
import { VerifyEmailUseCase } from './application/use-cases/verify-email.use-case.js';
import { RequestPasswordResetUseCase } from './application/use-cases/request-password-reset.use-case.js';
import { ResetPasswordUseCase } from './application/use-cases/reset-password.use-case.js';
import { RegisterUserUseCase } from './application/use-cases/register-user.use-case.js';

// ── Presentación ────────────────────────────────────────────────
import { MatriculaController } from './presentation/controllers/MatriculaController.js';
import { AuthController } from './presentation/controllers/AuthController.js';
import { crearMatriculaRouter } from './presentation/routes/matricula.routes.js';
import { crearAuthRouter } from './presentation/routes/auth.routes.js';
import { AdminController } from './presentation/controllers/AdminController.js';
import { crearAdminRouter } from './presentation/routes/admin.routes.js';

// ════════════════════════════════════════════════════════════════
// Función principal asíncrona (necesaria para await emailService.init())
// ════════════════════════════════════════════════════════════════
async function bootstrap(): Promise<void> {

  // ── 1. Instanciar servicios de infraestructura ───────────────────
  const emailService = new NodemailerEmailService();
  await emailService.init(); // Crea cuenta Ethereal en dev / conecta SMTP en prod

  const jwtService = new JwtService();
  const hashService = new BcryptHashService();

  // ── 2. Instanciar Repositorios (Infraestructura → Dominio) ───────
  const alumnoRepository = new PrismaAlumnoRepository(prisma);
  const materiaRepository = new PrismaMateriaRepository(prisma);
  const matriculaRepository = new PrismaMatriculaRepository(prisma);
  const userRepository = new PrismaUserRepository(prisma);

  // ── 3. Instanciar Servicios (Aplicación) ────────────────────────
  const matricularAlumnoService = new MatricularAlumnoService(
    alumnoRepository,
    materiaRepository,
    matriculaRepository,
  );

  const loginUseCase = new LoginUseCase(userRepository, hashService, jwtService);
  const sendVerificationEmailUseCase = new SendVerificationEmailUseCase(userRepository, emailService);
  const verifyEmailUseCase = new VerifyEmailUseCase(userRepository);
  const requestPasswordResetUseCase = new RequestPasswordResetUseCase(userRepository, emailService);
  const resetPasswordUseCase = new ResetPasswordUseCase(userRepository, hashService);
  const registerUserUseCase = new RegisterUserUseCase(userRepository, hashService, emailService);

  // ── 4. Instanciar Controladores (Presentación) ──────────────────
  const matriculaController = new MatriculaController(matricularAlumnoService);
  const authController = new AuthController(
    loginUseCase,
    sendVerificationEmailUseCase,
    verifyEmailUseCase,
    requestPasswordResetUseCase,
    resetPasswordUseCase,
    registerUserUseCase,
  );
  
  const adminController = new AdminController();

  // ── 5. Configurar Express ────────────────────────────────────────
  const app = express();

  app.use(helmet());
  app.use(cors({
    origin: process.env['APP_BASE_URL'] ?? 'http://localhost:4200',
    credentials: true, // Permite envío de cookies HttpOnly
  }));
  app.use(express.json());
  app.use(cookieParser()); // Necesario para leer req.cookies (refresh token)

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Rutas de la API
  app.use('/api/auth', crearAuthRouter(authController));
  app.use('/api/matriculas', crearMatriculaRouter(matriculaController));
  app.use('/api/admin', crearAdminRouter(adminController));

  // ── 6. Levantar el servidor ──────────────────────────────────────
  const PORT = Number(process.env['PORT'] ?? '3000');

  app.listen(PORT, () => {
    console.log('══════════════════════════════════════════════');
    console.log(`  🚀 Core Académico API`);
    console.log(`  📡 Servidor escuchando en http://localhost:${String(PORT)}`);
    console.log(`  🏥 Health check: http://localhost:${String(PORT)}/api/health`);
    console.log(`  🔐 Auth endpoints: http://localhost:${String(PORT)}/api/auth`);
    console.log('══════════════════════════════════════════════');
  });
}

bootstrap().catch((err: unknown) => {
  console.error('❌ Error fatal al iniciar la aplicación:', err);
  process.exit(1);
});
