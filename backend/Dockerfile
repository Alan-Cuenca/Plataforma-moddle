# ═══════════════════════════════════════════════════════════════
# Dockerfile — Core Académico Backend
# Node.js + TypeScript + Prisma 7 (MariaDB adapter)
# Multi-stage build optimizado para producción
# ═══════════════════════════════════════════════════════════════

# ── Stage 1: Dependencias ────────────────────────────────────
FROM node:22-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# ── Stage 2: Generación Prisma + Compilación TypeScript ──────
FROM node:22-alpine AS builder

WORKDIR /app

# Traer node_modules de la etapa anterior
COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./

# Generar Prisma Client desde el schema
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN npx prisma generate

# Compilar TypeScript a JavaScript
COPY tsconfig.json ./
COPY src ./src
# Los archivos generados por Prisma se necesitan para resolver imports
COPY --from=deps /app/node_modules ./node_modules
RUN npx tsc --outDir dist

# ── Stage 3: Imagen de producción ────────────────────────────
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Solo dependencias de producción
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copiar artefactos del build
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./

# Copiar el cliente generado de Prisma que vive dentro de node_modules
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Crear usuario no-root para seguridad
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 appuser
USER appuser

EXPOSE 3000

# Punto de entrada: asegúrate de crear src/main.ts con tu servidor
CMD ["node", "dist/src/main.js"]
