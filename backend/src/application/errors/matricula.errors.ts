/**
 * Errores de negocio para el caso de uso de matrícula.
 *
 * Capa: APLICACIÓN
 * Cada error representa una violación de una regla de negocio específica.
 * Todos extienden de una clase base para facilitar el manejo centralizado.
 */

/** Clase base para todos los errores del servicio de matrícula. */
export class MatriculaServiceError extends Error {
  public readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = 'MatriculaServiceError';
    this.code = code;
  }
}

/** Se lanzó cuando los parámetros de entrada no son válidos. */
export class MatriculaInputInvalidoError extends MatriculaServiceError {
  constructor() {
    super(
      'Los parámetros alumnoId y grupoClaseId deben ser números enteros positivos.',
      'MATRICULA_INPUT_INVALIDO',
    );
    this.name = 'MatriculaInputInvalidoError';
  }
}

/** El alumno especificado no existe en el sistema. */
export class AlumnoNoEncontradoError extends MatriculaServiceError {
  constructor(alumnoId: number) {
    super(
      `No se encontró un alumno con el ID ${String(alumnoId)}.`,
      'ALUMNO_NO_ENCONTRADO',
    );
    this.name = 'AlumnoNoEncontradoError';
  }
}

/** El grupo de clase especificado no existe en el sistema. */
export class GrupoClaseNoEncontradoError extends MatriculaServiceError {
  constructor(grupoClaseId: number) {
    super(
      `No se encontró un grupo de clase con el ID ${String(grupoClaseId)}.`,
      'GRUPO_CLASE_NO_ENCONTRADO',
    );
    this.name = 'GrupoClaseNoEncontradoError';
  }
}

/** La materia del grupo no pertenece a la carrera del alumno. */
export class CarreraIncompatibleError extends MatriculaServiceError {
  constructor() {
    super(
      'El alumno solo puede matricularse en materias que pertenezcan a su propia carrera.',
      'CARRERA_INCOMPATIBLE',
    );
    this.name = 'CarreraIncompatibleError';
  }
}

/** El alumno ya está matriculado en este grupo de clase. */
export class MatriculaDuplicadaError extends MatriculaServiceError {
  constructor() {
    super(
      'El alumno ya se encuentra matriculado en este grupo de clase.',
      'MATRICULA_DUPLICADA',
    );
    this.name = 'MatriculaDuplicadaError';
  }
}

/** El alumno alcanzó el límite de 5 materias por periodo académico. */
export class LimiteMatriculasPeriodoError extends MatriculaServiceError {
  constructor() {
    super(
      'El alumno ya ha alcanzado el límite máximo de 5 materias matriculadas en este periodo académico.',
      'LIMITE_MATRICULAS_PERIODO',
    );
    this.name = 'LimiteMatriculasPeriodoError';
  }
}

/** El alumno no ha aprobado la materia pre-requisito requerida. */
export class PreRequisitoNoAprobadoError extends MatriculaServiceError {
  constructor() {
    super(
      'El alumno no ha aprobado la materia pre-requisito necesaria para matricularse en esta materia (nota mínima: 7.00).',
      'PRE_REQUISITO_NO_APROBADO',
    );
    this.name = 'PreRequisitoNoAprobadoError';
  }
}