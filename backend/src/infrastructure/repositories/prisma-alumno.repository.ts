/**
 * Implementación concreta de IAlumnoRepository usando Prisma.
 *
 * Capa: INFRAESTRUCTURA
 * Recibe PrismaClient por inyección de dependencia en el constructor.
 */
import type { PrismaClient } from '@prisma/client';
import type {
  AlumnoConCarrera,
  IAlumnoRepository,
} from '../../domain/repositories/IAlumnoRepository.js';

export class PrismaAlumnoRepository implements IAlumnoRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findById(id: number): Promise<AlumnoConCarrera | null> {
    const alumno = await this.prisma.alumno.findUnique({
      where: { id },
      select: {
        id: true,
        carreraId: true,
      },
    });

    return alumno;
  }
}