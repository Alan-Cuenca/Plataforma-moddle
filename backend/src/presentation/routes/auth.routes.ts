/**
 * Rutas del módulo de Autenticación.
 *
 * Capa: PRESENTACIÓN
 *
 * POST /api/auth/login
 * POST /api/auth/send-verification
 * GET  /api/auth/verify-email?token=xxx
 * POST /api/auth/forgot-password
 * POST /api/auth/reset-password
 */
import { Router } from 'express';
import type { AuthController } from '../controllers/AuthController.js';

export function crearAuthRouter(controller: AuthController): Router {
  const router = Router();

  router.post('/login', controller.login);
  router.post('/register', controller.register);
  router.post('/send-verification', controller.sendVerificationEmail);
  router.get('/verify-email', controller.verifyEmail);
  router.post('/forgot-password', controller.forgotPassword);
  router.post('/reset-password', controller.resetPassword);

  return router;
}
