import { Router } from 'express';
import { AdminController } from '../controllers/AdminController.js';

export function crearAdminRouter(adminController: AdminController): Router {
  const router = Router();

  // Materias
  router.get('/materias', adminController.getMaterias.bind(adminController));
  router.post('/materias', adminController.createMateria.bind(adminController));
  router.put('/materias/:id', adminController.updateMateria.bind(adminController));
  router.delete('/materias/:id', adminController.deleteMateria.bind(adminController));

  // Estudiantes
  router.get('/estudiantes', adminController.getEstudiantes.bind(adminController));
  router.post('/estudiantes', adminController.createEstudiante.bind(adminController));
  router.delete('/estudiantes/:id', adminController.deleteEstudiante.bind(adminController));

  // Profesores
  router.get('/profesores', adminController.getProfesores.bind(adminController));
  router.post('/profesores', adminController.createProfesor.bind(adminController));
  router.delete('/profesores/:id', adminController.deleteProfesor.bind(adminController));

  // Carreras
  router.get('/carreras', adminController.getCarreras.bind(adminController));
  router.post('/carreras', adminController.createCarrera.bind(adminController));
  router.put('/carreras/:id', adminController.updateCarrera.bind(adminController));
  router.delete('/carreras/:id', adminController.deleteCarrera.bind(adminController));

  return router;
}
