import type { Request, Response } from 'express';
import { prisma } from '../../infrastructure/database/prisma.client.js';

export class AdminController {
  
  // ── Materias ──────────────────────────────────────────────────
  async getMaterias(_req: Request, res: Response) {
    try {
      const materias = await prisma.materia.findMany({
        include: { carrera: true, preRequisito: true },
      });
      res.json({ success: true, data: materias });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async createMateria(req: Request, res: Response) {
    try {
      const materia = await prisma.materia.create({ data: req.body });
      res.json({ success: true, data: materia });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async updateMateria(req: Request, res: Response) {
    try {
      const idParam = req.params['id'];
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr || '0', 10);
      const materia = await prisma.materia.update({
        where: { id },
        data: req.body,
      });
      res.json({ success: true, data: materia });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async deleteMateria(req: Request, res: Response) {
    try {
      const idParam = req.params['id'];
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr || '0', 10);
      await prisma.materia.delete({ where: { id } });
      res.json({ success: true, message: 'Eliminado correctamente' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ── Estudiantes (Alumnos) ──────────────────────────────────────
  async getEstudiantes(_req: Request, res: Response) {
    try {
      const estudiantes = await prisma.alumno.findMany({
        include: { usuario: true, carrera: true },
      });
      res.json({ success: true, data: estudiantes });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async createEstudiante(req: Request, res: Response) {
    try {
      const { nombres, apellidos, email, cedula, password, carreraId, codigo } = req.body;
      const estudiante = await prisma.$transaction(async (tx) => {
        const usuario = await tx.usuario.create({
          data: { nombres, apellidos, email, cedula, password, rol: 'ALUMNO', activo: true }
        });
        return await tx.alumno.create({
          data: { codigo, carreraId: Number(carreraId), usuarioId: usuario.id },
          include: { usuario: true, carrera: true }
        });
      });
      res.json({ success: true, data: estudiante });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async deleteEstudiante(req: Request, res: Response) {
    try {
      const idParam = req.params['id'];
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr || '0', 10);
      await prisma.$transaction(async (tx) => {
        const alumno = await tx.alumno.findUnique({ where: { id } });
        if (alumno) {
          await tx.alumno.delete({ where: { id } });
          await tx.usuario.delete({ where: { id: alumno.usuarioId } });
        }
      });
      res.json({ success: true, message: 'Estudiante eliminado' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ── Profesores ──────────────────────────────────────────────────
  async getProfesores(_req: Request, res: Response) {
    try {
      const profesores = await prisma.profesor.findMany({
        include: { usuario: true },
      });
      res.json({ success: true, data: profesores });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async createProfesor(req: Request, res: Response) {
    try {
      const { nombres, apellidos, email, cedula, password, especialidad, codigo } = req.body;
      const profesor = await prisma.$transaction(async (tx) => {
        const usuario = await tx.usuario.create({
          data: { nombres, apellidos, email, cedula, password, rol: 'PROFESOR', activo: true }
        });
        return await tx.profesor.create({
          data: { codigo, especialidad, usuarioId: usuario.id },
          include: { usuario: true }
        });
      });
      res.json({ success: true, data: profesor });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async deleteProfesor(req: Request, res: Response) {
    try {
      const idParam = req.params['id'];
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr || '0', 10);
      await prisma.$transaction(async (tx) => {
        const profesor = await tx.profesor.findUnique({ where: { id } });
        if (profesor) {
          await tx.profesor.delete({ where: { id } });
          await tx.usuario.delete({ where: { id: profesor.usuarioId } });
        }
      });
      res.json({ success: true, message: 'Profesor eliminado' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ── Carreras ──────────────────────────────────────────────────
  async getCarreras(_req: Request, res: Response) {
    try {
      const carreras = await prisma.carrera.findMany();
      res.json({ success: true, data: carreras });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async createCarrera(req: Request, res: Response) {
    try {
      const carrera = await prisma.carrera.create({ data: req.body });
      res.json({ success: true, data: carrera });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async updateCarrera(req: Request, res: Response) {
    try {
      const idParam = req.params['id'];
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr || '0', 10);
      const carrera = await prisma.carrera.update({
        where: { id },
        data: req.body,
      });
      res.json({ success: true, data: carrera });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async deleteCarrera(req: Request, res: Response) {
    try {
      const idParam = req.params['id'];
      const idStr = Array.isArray(idParam) ? idParam[0] : idParam;
      const id = parseInt(idStr || '0', 10);
      await prisma.carrera.delete({ where: { id } });
      res.json({ success: true, message: 'Eliminado correctamente' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}
