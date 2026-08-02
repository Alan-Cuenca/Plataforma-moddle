/**
 * Implementación concreta de IMateriaRepository usando Prisma.
 *
 * Capa: INFRAESTRUCTURA
 * Recibe PrismaClient por inyección de dependencia en el constructor.
 */
import type { PrismaClient } from '@prisma/client';
import type {
  GrupoClaseConMateria,
  IMateriaRepository,
} from '../../domain/repositories/IMateriaRepository.js';

export class PrismaMateriaRepository implements IMateriaRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findGrupoClaseConMateriaById(grupoClaseId: number): Promise<GrupoClaseConMateria | null> {
    const grupoClase = await this.prisma.grupoClase.findUnique({
      where: { id: grupoClaseId },
      select: {
        id: true,
        materiaId: true,
        periodoAcademicoId: true,
        materia: {
          select: {
            id: true,
            carreraId: true,
            preRequisitoId: true,
          },
        },
      },
    });

    return grupoClase;
  }
}