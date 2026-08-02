/**
 * Singleton de Prisma Client con adapter de MariaDB.
 *
 * Este módulo exporta una única instancia de PrismaClient para toda la
 * aplicación, evitando la creación de múltiples conexiones a la base de datos.
 *
 * Capa: INFRAESTRUCTURA
 * No debe importar nada de domain/ ni de application/.
 */
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

/**
 * Crea el adapter de MariaDB con las variables de entorno del sistema.
 * Se espera que las siguientes variables estén definidas en .env:
 *   - DB_HOST (default: localhost)
 *   - DB_PORT (default: 3307)
 *   - DB_USER (default: root)
 *   - DB_PASSWORD (default: rootpass)
 *   - DB_NAME (default: core_academico)
 */
function crearAdapter(): PrismaMariaDb {
  return new PrismaMariaDb({
    host: process.env['DB_HOST'] ?? 'localhost',
    port: Number(process.env['DB_PORT'] ?? '3307'),
    user: process.env['DB_USER'] ?? 'root',
    password: process.env['DB_PASSWORD'] ?? 'rootpass',
    database: process.env['DB_NAME'] ?? 'core_academico',
    connectionLimit: 10,
  });
}

const globalForPrisma = globalThis as unknown as {
  __prisma: PrismaClient | undefined;
};

export const prisma: PrismaClient =
  globalForPrisma.__prisma ??
  new PrismaClient({
    adapter: crearAdapter(),
  });

if (process.env['NODE_ENV'] !== 'production') {
  globalForPrisma.__prisma = prisma;
}