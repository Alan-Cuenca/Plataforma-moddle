/**
 * Interfaz del repositorio de Materias / Grupos de Clase.
 *
 * Capa: DOMINIO
 * Define el contrato para acceder a datos de materias y grupos de clase
 * sin acoplarse a ninguna tecnología de persistencia.
 */

/** Detalle de un grupo de clase con la materia y su pre-requisito. */
export interface GrupoClaseConMateria {
  readonly id: number;
  readonly materiaId: number;
  readonly periodoAcademicoId: number;
  readonly materia: {
    readonly id: number;
    readonly carreraId: number;
    readonly preRequisitoId: number | null;
  };
}

export interface IMateriaRepository {
  /**
   * Busca un grupo de clase por su ID, incluyendo los datos de la materia
   * asociada y su pre-requisito.
   * @returns El grupo de clase con detalle de materia, o `null` si no existe.
   */
  findGrupoClaseConMateriaById(grupoClaseId: number): Promise<GrupoClaseConMateria | null>;
}