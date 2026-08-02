/**
 * Barrel export para los repositorios del dominio.
 * Centraliza las importaciones de todas las interfaces.
 */
export type { IAlumnoRepository, AlumnoConCarrera } from './IAlumnoRepository.js';
export type { IMateriaRepository, GrupoClaseConMateria } from './IMateriaRepository.js';
export type {
  IMatriculaRepository,
  NuevaMatriculaInput,
  MatriculaCreada,
} from './IMatriculaRepository.js';
