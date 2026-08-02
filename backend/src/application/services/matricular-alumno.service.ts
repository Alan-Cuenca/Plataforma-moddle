/**
 * Caso de Uso: Matricular a un Alumno en un Grupo de Clase.
 *
 * Capa: APLICACIÓN
 *
 * Este servicio orquesta la lógica de negocio para la matrícula,
 * validando todas las reglas antes de efectuarla.
 *
 * Reglas de negocio validadas:
 * 1. El alumno debe existir en el sistema.
 * 2. El grupo de clase debe existir en el sistema.
 * 3. La materia del grupo debe pertenecer a la carrera del alumno.
 * 4. El alumno no puede estar ya matriculado en el mismo grupo de clase.
 * 5. El alumno puede tener un máximo de 5 materias por periodo académico.
 * 6. Si la materia tiene pre-requisito, el alumno debe haberlo aprobado (nota >= 7.00).
 *
 * Dependencias inyectadas por constructor (Inversión de Dependencias):
 * - IAlumnoRepository
 * - IMateriaRepository
 * - IMatriculaRepository
 */
import type { IAlumnoRepository } from '../../domain/repositories/IAlumnoRepository.js';
import type { IMateriaRepository } from '../../domain/repositories/IMateriaRepository.js';
import type { IMatriculaRepository, MatriculaCreada } from '../../domain/repositories/IMatriculaRepository.js';
import {
  AlumnoNoEncontradoError,
  CarreraIncompatibleError,
  GrupoClaseNoEncontradoError,
  LimiteMatriculasPeriodoError,
  MatriculaDuplicadaError,
  MatriculaInputInvalidoError,
  PreRequisitoNoAprobadoError,
} from '../errors/matricula.errors.js';

/** Constante de negocio: nota mínima para aprobar una materia. */
const NOTA_MINIMA_APROBACION = 7.00;

/** Constante de negocio: máximo de materias por periodo académico. */
const MAX_MATERIAS_POR_PERIODO = 5;

export class MatricularAlumnoService {
  private readonly alumnoRepository: IAlumnoRepository;
  private readonly materiaRepository: IMateriaRepository;
  private readonly matriculaRepository: IMatriculaRepository;

  constructor(
    alumnoRepository: IAlumnoRepository,
    materiaRepository: IMateriaRepository,
    matriculaRepository: IMatriculaRepository,
  ) {
    this.alumnoRepository = alumnoRepository;
    this.materiaRepository = materiaRepository;
    this.matriculaRepository = matriculaRepository;
  }

  /**
   * Ejecuta el caso de uso de matrícula.
   *
   * @param alumnoId - ID del alumno a matricular.
   * @param grupoClaseId - ID del grupo de clase en el que se quiere matricular.
   * @returns La matrícula creada con sus datos completos.
   * @throws {MatriculaInputInvalidoError} Si los IDs no son enteros positivos.
   * @throws {AlumnoNoEncontradoError} Si el alumno no existe.
   * @throws {GrupoClaseNoEncontradoError} Si el grupo de clase no existe.
   * @throws {CarreraIncompatibleError} Si la materia no pertenece a la carrera del alumno.
   * @throws {MatriculaDuplicadaError} Si el alumno ya está matriculado en ese grupo.
   * @throws {LimiteMatriculasPeriodoError} Si el alumno ya tiene 5 materias en el periodo.
   * @throws {PreRequisitoNoAprobadoError} Si no aprobó el pre-requisito con nota >= 7.00.
   */
  async execute(alumnoId: number, grupoClaseId: number): Promise<MatriculaCreada> {
    // ── Validación de entrada ──────────────────────────────────────────
    this.validarInput(alumnoId, grupoClaseId);

    // ── 1. Verificar que el alumno existe ──────────────────────────────
    const alumno = await this.alumnoRepository.findById(alumnoId);
    if (alumno === null) {
      throw new AlumnoNoEncontradoError(alumnoId);
    }

    // ── 2. Verificar que el grupo de clase existe ──────────────────────
    const grupoClase = await this.materiaRepository.findGrupoClaseConMateriaById(grupoClaseId);
    if (grupoClase === null) {
      throw new GrupoClaseNoEncontradoError(grupoClaseId);
    }

    // ── 3. Validar que la materia pertenece a la carrera del alumno ────
    if (alumno.carreraId !== grupoClase.materia.carreraId) {
      throw new CarreraIncompatibleError();
    }

    // ── 4. Validar que no exista una matrícula duplicada ───────────────
    const yaMatriculado = await this.matriculaRepository.existeMatricula(alumnoId, grupoClaseId);
    if (yaMatriculado) {
      throw new MatriculaDuplicadaError();
    }

    // ── 5. Validar el límite de materias por periodo ──────────────────
    const totalMatriculasEnPeriodo = await this.matriculaRepository.contarMatriculasPorPeriodo(
      alumnoId,
      grupoClase.periodoAcademicoId,
    );
    if (totalMatriculasEnPeriodo >= MAX_MATERIAS_POR_PERIODO) {
      throw new LimiteMatriculasPeriodoError();
    }

    // ── 6. Validar pre-requisito (si aplica) ──────────────────────────
    const { preRequisitoId } = grupoClase.materia;
    if (preRequisitoId !== null) {
      const notaPreRequisito = await this.matriculaRepository.obtenerNotaFinalEnMateria(
        alumnoId,
        preRequisitoId,
      );

      if (notaPreRequisito === null || notaPreRequisito < NOTA_MINIMA_APROBACION) {
        throw new PreRequisitoNoAprobadoError();
      }
    }

    // ── Todas las validaciones pasaron: crear la matrícula ─────────────
    return this.matriculaRepository.crear({
      alumnoId,
      grupoClaseId,
    });
  }

  /**
   * Valida que los parámetros de entrada sean enteros positivos.
   */
  private validarInput(alumnoId: number, grupoClaseId: number): void {
    const esAlumnoIdValido = Number.isInteger(alumnoId) && alumnoId > 0;
    const esGrupoClaseIdValido = Number.isInteger(grupoClaseId) && grupoClaseId > 0;

    if (!esAlumnoIdValido || !esGrupoClaseIdValido) {
      throw new MatriculaInputInvalidoError();
    }
  }
}