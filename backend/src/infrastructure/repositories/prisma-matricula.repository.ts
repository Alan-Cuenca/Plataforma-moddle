/**
 * Implementación concreta de IMatriculaRepository usando Prisma.
 *
 * Capa: INFRAESTRUCTURA
 * Recibe PrismaClient por inyección de dependencia en el constructor.
 */
import type { PrismaClient } from '@prisma/client';
import type {
  IMatriculaRepository,
  MatriculaCreada,
  NuevaMatriculaInput,
} from '../../domain/repositories/IMatriculaRepository.js';

export class PrismaMatriculaRepository implements IMatriculaRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async existeMatricula(alumnoId: number, grupoClaseId: number): Promise<boolean> {
    const matricula = await this.prisma.matricula.findUnique({
      where: {
        alumnoId_grupoClaseId: {
          alumnoId,
          grupoClaseId,
        },
      },
      select: { id: true },
    });

    return matricula !== null;
  }

  async contarMatriculasPorPeriodo(alumnoId: number, periodoAcademicoId: number): Promise<number> {
    return this.prisma.matricula.count({
      where: {
        alumnoId,
        grupoClase: {
          periodoAcademicoId,
        },
      },
    });
  }

  async obtenerNotaFinalEnMateria(alumnoId: number, materiaId: number): Promise<number | null> {
    const matricula = await this.prisma.matricula.findFirst({
      where: {
        alumnoId,
        grupoClase: {
          materiaId,
        },
        estadoAcademico: 'APROBADO',
      },
      orderBy: {
        fechaRegistro: 'desc',
      },
      select: {
        notaFinal: true,
      },
    });

    if (matricula === null || matricula.notaFinal === null) {
      return null;
    }

    // Prisma retorna Decimal; convertimos a number para el dominio.
    return Number(matricula.notaFinal);
  }

  async crear(data: NuevaMatriculaInput): Promise<MatriculaCreada> {
    const matricula = await this.prisma.matricula.create({
      data: {
        alumnoId: data.alumnoId,
        grupoClaseId: data.grupoClaseId,
      },
      select: {
        id: true,
        alumnoId: true,
        grupoClaseId: true,
        estadoAcademico: true,
        notaFinal: true,
        fechaRegistro: true,
      },
    });

    return {
      id: matricula.id,
      alumnoId: matricula.alumnoId,
      grupoClaseId: matricula.grupoClaseId,
      estadoAcademico: matricula.estadoAcademico,
      notaFinal: matricula.notaFinal !== null ? Number(matricula.notaFinal) : null,
      fechaRegistro: matricula.fechaRegistro,
    };
  }
}