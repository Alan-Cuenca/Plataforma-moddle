# EduFlow - Plataforma Educativa (Moodle-like System)

EduFlow es un prototipo de gestión académica con una API en Node.js organizada por capas y una interfaz en Angular. Permite gestionar estudiantes, profesores, materias, carreras y matrículas.

> **Estado: prototipo.** Las rutas `/api/admin` y `/api/matriculas` todavía no comprueban la sesión ni el rol en el servidor, así que no debe publicarse en Internet. El backend no tiene tests y los indicadores del panel muestran cifras de ejemplo.

## 🚀 Tecnologías Utilizadas

### Backend
- **Node.js** & **TypeScript**
- **Express.js** (Framework de API REST)
- **Prisma ORM** (Gestión de base de datos)
- **MariaDB** (Base de datos relacional, compatible con MySQL)
- **Arquitectura Cebolla (Clean Architecture)**: Separación estricta por Dominio, Casos de Uso, Puertos/Adaptadores e Infraestructura.

### Frontend
- **Angular 22** (Stand-alone components, Signals, Control Flow)
- **Angular Material 3** (Componentes de UI y sistemas de diseño)
- **SCSS** (Estilos y variables de diseño modular)
- **Diseño M3** (Moderno, reactivo, inspirado en "Academic Precision")

### Infraestructura
- **Docker & Docker Compose** (Base de datos, backend, frontend y un contenedor de Moodle que aún no está integrado con la aplicación)
- **Nginx** (Servidor estático de producción para el frontend)

## 📦 Estructura del Proyecto

El repositorio opera bajo un modelo monorepo básico dividido en los siguientes servicios principales:

```
Plataforma-moddle/
├── backend/          # API REST (Node + Express + Prisma)
├── frontend/         # SPA (Angular 22)
├── docker-compose.yml# Orquestación de contenedores
└── ...
```

## ⚙️ Requisitos Previos

Asegúrate de tener instalados los siguientes componentes antes de iniciar el proyecto:
- **Docker** y **Docker Compose**
- *(Opcional, para desarrollo local)* Node.js v20+ y NPM

## 🛠️ Cómo Ejecutar el Proyecto (Vía Docker)

Docker Compose levanta los servicios. Las tablas se crean aparte (paso 3).

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/Alan-Cuenca/Plataforma-moddle.git
   cd Plataforma-moddle
   ```

2. **Inicia los servicios**:
   Usa Docker Compose para levantar la base de datos (MariaDB), el backend y el frontend.
   ```bash
   docker compose up -d --build
   ```

3. **Tablas de la base de datos**:
   El repositorio aún no incluye migraciones. Crea las tablas a partir del esquema de Prisma, desde tu equipo y con `DATABASE_URL` definida en `backend/.env` (la base queda en el puerto 3307):
   ```bash
   cd backend
   npm install
   npx prisma db push
   ```

4. **Acceso a la plataforma**:
   - **Frontend (Interfaz Gráfica)**: [http://localhost:4200](http://localhost:4200)
   - **Backend (API)**: [http://localhost:3000](http://localhost:3000)

## 🔑 Cuentas de Acceso de Prueba
Durante el desarrollo, puedes registrar un nuevo usuario desde la pantalla principal, o cargar datos de ejemplo con `npm run db:seed` desde `backend/`.

## 🔒 Roles y Funcionalidades
El inicio de sesión usa JWT. Por ahora los permisos por rol solo se aplican en la interfaz:
- **ADMIN**: Ve las acciones para crear y eliminar materias, estudiantes, profesores y carreras, y para editar materias y carreras.
- **PROFESOR** y **ESTUDIANTE**: Ven las matrículas recientes en el panel y las mismas pantallas sin esas acciones. Todavía no tienen vistas propias.

## 🧑‍💻 Decisiones Arquitectónicas

- **Clean Architecture (Backend)**: Separa dominio, casos de uso e infraestructura para poder reemplazar dependencias, como la librería de cifrado.
- **Inyección de Dependencias**: Tanto en Angular como en Node.js.
- **Transacciones ACID**: Usamos las transacciones interconectadas de Prisma (`prisma.$transaction`) al crear estudiantes o profesores para asegurar que se cree atómicamente la cuenta base (`Usuario`) enlazada a las tablas específicas del rol, manteniendo la integridad referencial.
- **Angular Signals**: El estado de las pantallas usa Signals para reducir las suscripciones de RxJS.

---
*Proyecto personal de Alan Puruncajas.*
