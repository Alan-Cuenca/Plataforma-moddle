/**
 * Interfaz del repositorio de Alumnos.
 *
 * Capa: DOMINIO
 * Define el contrato para acceder a datos de alumnos sin acoplarse
 * a ninguna tecnología de persistencia.
 */

/** Representación mínima del alumno para operaciones de matrícula. */
export interface AlumnoConCarrera {
  readonly id: number;
  readonly carreraId: number;
}

export interface IAlumnoRepository {
  /**
   * Busca un alumno por su ID.
   * @returns El alumno con su carrera asociada, o `null` si no existe.
   */
  findById(id: number): Promise<AlumnoConCarrera | null>;
}