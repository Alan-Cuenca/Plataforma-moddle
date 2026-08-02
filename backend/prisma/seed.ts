/**
 * Prisma Seed Script — EduFlow Plataforma Educativa
 *
 * Inserta datos de prueba realistas para poder auditar
 * el sistema en condiciones de uso real.
 *
 * Ejecutar con:  npx prisma db seed
 * O desde Docker: docker exec <backend-container> npx prisma db seed
 */
import { Rol, EstadoAcademico } from '@prisma/client';
import type { Profesor, GrupoClase, Alumno } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { prisma } from '../src/infrastructure/database/prisma.client.js';

const SALT_ROUNDS = 12;

async function hash(plain: string): Promise<string> {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

async function main(): Promise<void> {
  console.log('🌱 Iniciando seeding de EduFlow...\n');

  // ══════════════════════════════════════════════════════════
  // 1. CARRERAS
  // ══════════════════════════════════════════════════════════
  console.log('  📚 Creando carreras...');
  const carreraIS = await prisma.carrera.upsert({
    where: { codigo: 'IS-01' },
    update: {},
    create: {
      nombre: 'Ingeniería en Sistemas',
      codigo: 'IS-01',
      descripcion: 'Formación integral en desarrollo de software, redes y gestión TI.',
      activa: true,
    },
  });

  const carreraIND = await prisma.carrera.upsert({
    where: { codigo: 'IND-01' },
    update: {},
    create: {
      nombre: 'Ingeniería Industrial',
      codigo: 'IND-01',
      descripcion: 'Optimización de procesos productivos y gestión empresarial.',
      activa: true,
    },
  });

  const carreraICIV = await prisma.carrera.upsert({
    where: { codigo: 'ICIV-01' },
    update: {},
    create: {
      nombre: 'Ingeniería Civil',
      codigo: 'ICIV-01',
      descripcion: 'Diseño y construcción de infraestructura urbana y rural.',
      activa: true,
    },
  });

  const carreraADM = await prisma.carrera.upsert({
    where: { codigo: 'ADM-01' },
    update: {},
    create: {
      nombre: 'Administración de Empresas',
      codigo: 'ADM-01',
      descripcion: 'Gestión estratégica organizacional y liderazgo empresarial.',
      activa: true,
    },
  });

  console.log(`     ✓ ${carreraIS.nombre}`);
  console.log(`     ✓ ${carreraIND.nombre}`);
  console.log(`     ✓ ${carreraICIV.nombre}`);
  console.log(`     ✓ ${carreraADM.nombre}`);

  // ══════════════════════════════════════════════════════════
  // 2. PERÍODO ACADÉMICO
  // ══════════════════════════════════════════════════════════
  console.log('\n  📅 Creando período académico...');
  const periodo = await prisma.periodoAcademico.upsert({
    where: { nombre: '2026-II' },
    update: {},
    create: {
      nombre: '2026-II',
      fechaInicio: new Date('2026-08-01'),
      fechaFin: new Date('2026-12-20'),
      activo: true,
    },
  });
  console.log(`     ✓ Período: ${periodo.nombre}`);

  // ══════════════════════════════════════════════════════════
  // 3. MATERIAS
  // ══════════════════════════════════════════════════════════
  console.log('\n  📖 Creando materias...');

  // IS
  const calc1 = await prisma.materia.upsert({
    where: { codigo: 'IS-MAT-101' },
    update: {},
    create: { nombre: 'Cálculo I', codigo: 'IS-MAT-101', creditos: 4, semestre: 1, carreraId: carreraIS.id, activa: true },
  });
  const prog1 = await prisma.materia.upsert({
    where: { codigo: 'IS-PRG-101' },
    update: {},
    create: { nombre: 'Programación I', codigo: 'IS-PRG-101', creditos: 4, semestre: 1, carreraId: carreraIS.id, activa: true },
  });
  const alg = await prisma.materia.upsert({
    where: { codigo: 'IS-MAT-102' },
    update: {},
    create: { nombre: 'Álgebra Lineal', codigo: 'IS-MAT-102', creditos: 4, semestre: 2, carreraId: carreraIS.id, preRequisitoId: calc1.id, activa: true },
  });
  const bd = await prisma.materia.upsert({
    where: { codigo: 'IS-BD-201' },
    update: {},
    create: { nombre: 'Bases de Datos I', codigo: 'IS-BD-201', creditos: 4, semestre: 3, carreraId: carreraIS.id, preRequisitoId: prog1.id, activa: true },
  });

  // IND
  const estadIS = await prisma.materia.upsert({
    where: { codigo: 'IND-EST-101' },
    update: {},
    create: { nombre: 'Estadística I', codigo: 'IND-EST-101', creditos: 3, semestre: 2, carreraId: carreraIND.id, activa: true },
  });
  const io = await prisma.materia.upsert({
    where: { codigo: 'IND-IO-201' },
    update: {},
    create: { nombre: 'Investigación de Operaciones', codigo: 'IND-IO-201', creditos: 4, semestre: 3, carreraId: carreraIND.id, preRequisitoId: estadIS.id, activa: true },
  });

  // Civil
  const fisGen = await prisma.materia.upsert({
    where: { codigo: 'ICIV-FIS-101' },
    update: {},
    create: { nombre: 'Física General', codigo: 'ICIV-FIS-101', creditos: 4, semestre: 1, carreraId: carreraICIV.id, activa: true },
  });
  const resistMat = await prisma.materia.upsert({
    where: { codigo: 'ICIV-RES-201' },
    update: {},
    create: { nombre: 'Resistencia de Materiales', codigo: 'ICIV-RES-201', creditos: 4, semestre: 3, carreraId: carreraICIV.id, preRequisitoId: fisGen.id, activa: true },
  });

  // ADM
  const contab = await prisma.materia.upsert({
    where: { codigo: 'ADM-CON-101' },
    update: {},
    create: { nombre: 'Contabilidad General', codigo: 'ADM-CON-101', creditos: 3, semestre: 1, carreraId: carreraADM.id, activa: true },
  });

  console.log('     ✓ 9 materias creadas');

  // ══════════════════════════════════════════════════════════
  // 4. PROFESORES (Usuarios + Profesor)
  // ══════════════════════════════════════════════════════════
  console.log('\n  👨‍🏫 Creando profesores...');

  const profUsers = [
    { cedula: 'P001', nombres: 'Roberto', apellidos: 'Hernández Silva', email: 'r.hernandez@eduflow.edu', esp: 'Ciencias de la Computación' },
    { cedula: 'P002', nombres: 'Claudia',  apellidos: 'Morales Quispe',  email: 'c.morales@eduflow.edu',  esp: 'Ingeniería Industrial' },
    { cedula: 'P003', nombres: 'Andrés',   apellidos: 'Castillo Vega',   email: 'a.castillo@eduflow.edu', esp: 'Matemáticas Aplicadas' },
    { cedula: 'P004', nombres: 'Patricia', apellidos: 'Suárez León',     email: 'p.suarez@eduflow.edu',   esp: 'Ingeniería Civil' },
  ];

  const profesores: Profesor[] = [];
  for (const pu of profUsers) {
    const usuProf = await prisma.usuario.upsert({
      where: { email: pu.email },
      update: {},
      create: {
        cedula: pu.cedula,
        nombres: pu.nombres,
        apellidos: pu.apellidos,
        email: pu.email,
        password: await hash('Profesor2026!'),
        rol: Rol.PROFESOR,
        emailVerificado: true,
      },
    });
    const prof = await prisma.profesor.upsert({
      where: { usuarioId: usuProf.id },
      update: {},
      create: { codigo: `PROF-${pu.cedula}`, usuarioId: usuProf.id, especialidad: pu.esp },
    });
    profesores.push(prof);
    console.log(`     ✓ Prof. ${pu.nombres} ${pu.apellidos}`);
  }

  // ══════════════════════════════════════════════════════════
  // 5. GRUPOS DE CLASE
  // ══════════════════════════════════════════════════════════
  console.log('\n  🏫 Creando grupos de clase...');

  const gruposData = [
    { nombre: 'IS-CAL1-A', materiaId: calc1.id,   profesorId: profesores[2]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 30 },
    { nombre: 'IS-PRG1-A', materiaId: prog1.id,   profesorId: profesores[0]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 25 },
    { nombre: 'IS-ALG-A',  materiaId: alg.id,     profesorId: profesores[2]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 28 },
    { nombre: 'IS-BD1-A',  materiaId: bd.id,      profesorId: profesores[0]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 25 },
    { nombre: 'IND-EST-A', materiaId: estadIS.id, profesorId: profesores[1]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 35 },
    { nombre: 'IND-IO-A',  materiaId: io.id,      profesorId: profesores[1]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 30 },
    { nombre: 'CIV-FIS-A', materiaId: fisGen.id,  profesorId: profesores[3]!.id, periodoAcademicoId: periodo.id, cupoMaximo: 30 },
  ];

  const grupos: GrupoClase[] = [];
  for (const g of gruposData) {
    let grupo;
    try {
      grupo = await prisma.grupoClase.upsert({
        where: { id: grupos.length + 1 },
        update: {},
        create: g,
      });
    } catch {
      grupo = await prisma.grupoClase.create({ data: g });
    }
    grupos.push(grupo);
  }
  console.log(`     ✓ ${grupos.length} grupos de clase creados`);

  // ══════════════════════════════════════════════════════════
  // 6. ALUMNOS (Usuarios + Alumno)
  // ══════════════════════════════════════════════════════════
  console.log('\n  👩‍🎓 Creando alumnos...');

  const alumnosData = [
    { cedula: 'A001', nombres: 'Ana',      apellidos: 'García López',     email: 'a.garcia@estudiante.edu',    carreraId: carreraIS.id },
    { cedula: 'A002', nombres: 'Luis',     apellidos: 'Martínez Ruiz',    email: 'l.martinez@estudiante.edu',  carreraId: carreraIND.id },
    { cedula: 'A003', nombres: 'María',    apellidos: 'Rodríguez Santos', email: 'm.rodriguez@estudiante.edu', carreraId: carreraIS.id },
    { cedula: 'A004', nombres: 'Carlos',   apellidos: 'Vega Torres',      email: 'c.vega@estudiante.edu',      carreraId: carreraICIV.id },
    { cedula: 'A005', nombres: 'Sofía',    apellidos: 'Herrera Pacheco',  email: 's.herrera@estudiante.edu',   carreraId: carreraIND.id },
    { cedula: 'A006', nombres: 'Diego',    apellidos: 'Fuentes Mora',     email: 'd.fuentes@estudiante.edu',   carreraId: carreraIS.id },
    { cedula: 'A007', nombres: 'Valentina', apellidos: 'Cruz Mendez',     email: 'v.cruz@estudiante.edu',      carreraId: carreraADM.id },
    { cedula: 'A008', nombres: 'Sebastián', apellidos: 'Ríos Peralta',    email: 's.rios@estudiante.edu',      carreraId: carreraIS.id },
    { cedula: 'A009', nombres: 'Camila',   apellidos: 'Salinas Díaz',     email: 'c.salinas@estudiante.edu',   carreraId: carreraIND.id },
    { cedula: 'A010', nombres: 'Felipe',   apellidos: 'Gutiérrez Ponce',  email: 'f.gutierrez@estudiante.edu', carreraId: carreraICIV.id },
    { cedula: 'A011', nombres: 'Isabella', apellidos: 'Vargas Castillo',  email: 'i.vargas@estudiante.edu',    carreraId: carreraIS.id },
    { cedula: 'A012', nombres: 'Mateo',    apellidos: 'Jiménez Rojas',    email: 'm.jimenez@estudiante.edu',   carreraId: carreraADM.id },
  ];

  const alumnos: Alumno[] = [];
  const defaultPass = await hash('Alumno2026!');
  for (const ad of alumnosData) {
    const usuAlum = await prisma.usuario.upsert({
      where: { email: ad.email },
      update: {},
      create: {
        cedula: ad.cedula,
        nombres: ad.nombres,
        apellidos: ad.apellidos,
        email: ad.email,
        password: defaultPass,
        rol: Rol.ALUMNO,
        emailVerificado: true,
      },
    });
    const alumno = await prisma.alumno.upsert({
      where: { usuarioId: usuAlum.id },
      update: {},
      create: {
        codigo: `AL-2026-${ad.cedula}`,
        usuarioId: usuAlum.id,
        carreraId: ad.carreraId,
      },
    });
    alumnos.push(alumno);
    console.log(`     ✓ ${ad.nombres} ${ad.apellidos}`);
  }

  // ══════════════════════════════════════════════════════════
  // 7. MATRÍCULAS
  // ══════════════════════════════════════════════════════════
  console.log('\n  📝 Creando matrículas...');

  const matriculasData = [
    { alumnoId: alumnos[0]!.id, grupoClaseId: grupos[0]!.id, estado: EstadoAcademico.EN_CURSO }, // Ana → Cálculo I
    { alumnoId: alumnos[0]!.id, grupoClaseId: grupos[1]!.id, estado: EstadoAcademico.EN_CURSO }, // Ana → Prog I
    { alumnoId: alumnos[2]!.id, grupoClaseId: grupos[0]!.id, estado: EstadoAcademico.EN_CURSO }, // María → Cálculo I
    { alumnoId: alumnos[2]!.id, grupoClaseId: grupos[3]!.id, estado: EstadoAcademico.EN_CURSO }, // María → BD I
    { alumnoId: alumnos[1]!.id, grupoClaseId: grupos[4]!.id, estado: EstadoAcademico.EN_CURSO }, // Luis → Estadística
    { alumnoId: alumnos[4]!.id, grupoClaseId: grupos[4]!.id, estado: EstadoAcademico.EN_CURSO }, // Sofía → Estadística
    { alumnoId: alumnos[4]!.id, grupoClaseId: grupos[5]!.id, estado: EstadoAcademico.EN_CURSO }, // Sofía → IO
    { alumnoId: alumnos[3]!.id, grupoClaseId: grupos[6]!.id, estado: EstadoAcademico.EN_CURSO }, // Carlos → Física
    { alumnoId: alumnos[5]!.id, grupoClaseId: grupos[1]!.id, estado: EstadoAcademico.EN_CURSO }, // Diego → Prog I
    { alumnoId: alumnos[5]!.id, grupoClaseId: grupos[2]!.id, estado: EstadoAcademico.EN_CURSO }, // Diego → Álgebra
  ];

  let matriculasCreadas = 0;
  for (const m of matriculasData) {
    await prisma.matricula.upsert({
      where: { alumnoId_grupoClaseId: { alumnoId: m.alumnoId, grupoClaseId: m.grupoClaseId } },
      update: {},
      create: { alumnoId: m.alumnoId, grupoClaseId: m.grupoClaseId, estadoAcademico: m.estado },
    });
    matriculasCreadas++;
  }
  console.log(`     ✓ ${matriculasCreadas} matrículas creadas`);

  // ══════════════════════════════════════════════════════════
  // 8. USUARIO ADMIN
  // ══════════════════════════════════════════════════════════
  console.log('\n  🔐 Creando usuario admin...');
  await prisma.usuario.upsert({
    where: { email: 'admin@eduflow.edu' },
    update: {},
    create: {
      cedula: 'ADMIN-001',
      nombres: 'Administrador',
      apellidos: 'EduFlow',
      email: 'admin@eduflow.edu',
      password: await hash('Admin2026!'),
      rol: Rol.ADMIN,
      emailVerificado: true,
    },
  });
  console.log('     ✓ admin@eduflow.edu  /  Admin2026!');

  console.log('\n✅ Seeding completado exitosamente!');
  console.log('\n📋 Credenciales de prueba:');
  console.log('   Admin:    admin@eduflow.edu    /  Admin2026!');
  console.log('   Profesor: r.hernandez@eduflow.edu  /  Profesor2026!');
  console.log('   Alumno:   a.garcia@estudiante.edu  /  Alumno2026!');
}

main()
  .catch(e => {
    console.error('❌ Error en seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
