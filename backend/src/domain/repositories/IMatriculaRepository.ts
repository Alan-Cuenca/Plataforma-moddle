/**
 * Interfaz del repositorio de Matrículas.
 *
 * Capa: DOMINIO
 * Define el contrato para gestionar matrículas sin acoplarse
 * a ninguna tecnología de persistencia.
 */

/** Datos necesarios para crear una nueva matrícula. */
export interface NuevaMatriculaInput {
  readonly alumnoId: number;
  readonly grupoClaseId: number;
}

/** Representación de una matrícula ya creada en el sistema. */
export interface MatriculaCreada {
  readonly id: number;
  readonly alumnoId: number;
  readonly grupoClaseId: number;
  readonly estadoAcademico: 'EN_CURSO' | 'APROBADO' | 'REPROBADO' | 'RETIRADO';
  readonly notaFinal: number | null;
  readonly fechaRegistro: Date;
}

export interface IMatriculaRepository {
  /**
   * Verifica si un alumno ya está matriculado en un grupo de clase específico.
   */
  existeMatricula(alumnoId: number, grupoClaseId: number): Promise<boolean>;

  /**
   * Cuenta cuántas matrículas tiene un alumno en un periodo académico dado.
   */
  contarMatriculasPorPeriodo(alumnoId: number, periodoAcademicoId: number): Promise<number>;

  /**
   * Obtiene la nota final más reciente de un alumno en una materia específica.
   * Se usa para verificar si aprobó el pre-requisito.
   * @returns La nota final numérica, o `null` si nunca cursó la materia.
   */
  obtenerNotaFinalEnMateria(alumnoId: number, materiaId: number): Promise<number | null>;

  /**
   * Registra una nueva matrícula en el sistema.
   */
  crear(data: NuevaMatriculaInput): Promise<MatriculaCreada>;
}