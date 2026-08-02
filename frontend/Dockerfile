# ═══════════════════════════════════════════════════════════════
# Dockerfile — Frontend Angular
# Multi-stage build: Node.js (build) → Nginx (serve)
# ═══════════════════════════════════════════════════════════════

# ── Stage 1: Instalar dependencias y compilar Angular ────────
FROM node:22-alpine AS builder

WORKDIR /app

# Instalar dependencias primero (mejor cache de Docker)
COPY package.json package-lock.json ./
RUN npm ci

# Copiar código fuente y compilar para producción
COPY . .
RUN npm run build -- --configuration=production

# ── Stage 2: Servir con Nginx ────────────────────────────────
FROM nginx:1.25-alpine AS runner

# Eliminar la configuración por defecto de Nginx
RUN rm /etc/nginx/conf.d/default.conf

# Copiar configuración personalizada para SPA (Angular)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos estáticos compilados de Angular
# Ajustar la ruta según el nombre de tu proyecto Angular
COPY --from=builder /app/dist/frontend/browser /usr/share/nginx/html

EXPOSE 80

# Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]
