/**
 * Rutas REST para el recurso Matrícula.
 *
 * Capa: PRESENTACIÓN
 *
 * Recibe una instancia del controlador ya construida (inyectada desde main.ts)
 * y la asocia a los endpoints correspondientes.
 */
import { Router } from 'express';
import type { MatriculaController } from '../controllers/MatriculaController.js';

/**
 * Crea y retorna el router de matrículas con el controlador inyectado.
 *
 * @param controller - Instancia de MatriculaController ya configurada.
 * @returns Router de Express con las rutas de matrícula.
 */
export function crearMatriculaRouter(controller: MatriculaController): Router {
  const router = Router();

  // POST /api/matriculas — Matricular un alumno en un grupo de clase
  router.post('/', controller.matricular);

  return router;
}
