/**
 * Controlador REST para el recurso Matrícula.
 *
 * Capa: PRESENTACIÓN
 *
 * Responsabilidades:
 * - Extraer datos del request HTTP (req.body).
 * - Delegar la lógica al caso de uso (MatricularAlumnoService).
 * - Traducir errores de dominio a respuestas HTTP apropiadas.
 *
 * No contiene lógica de negocio. Recibe el servicio por DI.
 */
import type { Request, Response } from 'express';
import type { MatricularAlumnoService } from '../../application/services/matricular-alumno.service.js';
import { MatriculaServiceError } from '../../application/errors/matricula.errors.js';

export class MatriculaController {
  private readonly matricularAlumnoService: MatricularAlumnoService;

  constructor(matricularAlumnoService: MatricularAlumnoService) {
    this.matricularAlumnoService = matricularAlumnoService;
  }

  /**
   * POST /api/matriculas
   *
   * Body esperado: { "alumnoId": number, "grupoClaseId": number }
   *
   * Respuestas:
   * - 201: Matrícula creada exitosamente.
   * - 400: Violación de regla de negocio (con código y mensaje).
   * - 500: Error interno inesperado.
   */
  matricular = async (req: Request, res: Response): Promise<void> => {
    try {
      const { alumnoId, grupoClaseId } = req.body as {
        alumnoId: unknown;
        grupoClaseId: unknown;
      };

      const resultado = await this.matricularAlumnoService.execute(
        Number(alumnoId),
        Number(grupoClaseId),
      );

      res.status(201).json({
        success: true,
        message: 'Matrícula registrada exitosamente.',
        data: resultado,
      });
    } catch (error: unknown) {
      if (error instanceof MatriculaServiceError) {
        res.status(400).json({
          success: false,
          code: error.code,
          message: error.message,
        });
        return;
      }

      // Error inesperado — no exponer detalles internos
      const errorMessage =
        error instanceof Error ? error.message : 'Error desconocido';

      console.error('[MatriculaController] Error inesperado:', errorMessage);

      res.status(500).json({
        success: false,
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Ha ocurrido un error interno en el servidor.',
      });
    }
  };
}
