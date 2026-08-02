# EduFlow - Plataforma Educativa (Moodle-like System)

EduFlow es una moderna plataforma de gestión académica y educativa orientada a universidades y centros de estudios superiores. Construida con una sólida arquitectura limpia (Clean Architecture) en el backend y una interfaz de usuario avanzada en el frontend, permite la gestión integral de Estudiantes, Profesores, Materias, Programas Académicos (Carreras) y Matrículas.

## 🚀 Tecnologías Utilizadas

### Backend
- **Node.js** & **TypeScript**
- **Express.js** (Framework de API REST)
- **Prisma ORM** (Gestión de base de datos)
- **MySQL** (Base de datos relacional)
- **Arquitectura Cebolla (Clean Architecture)**: Separación estricta por Dominio, Casos de Uso, Puertos/Adaptadores e Infraestructura.

### Frontend
- **Angular 18** (Stand-alone components, Signals, Control Flow)
- **Angular Material 3** (Componentes de UI y sistemas de diseño)
- **SCSS** (Estilos y variables de diseño modular)
- **Diseño M3** (Moderno, reactivo, inspirado en "Academic Precision")

### Infraestructura
- **Docker & Docker Compose** (Containerización completa del ecosistema)
- **Nginx** (Servidor estático de producción para el frontend)

## 📦 Estructura del Proyecto

El repositorio opera bajo un modelo monorepo básico dividido en los siguientes servicios principales:

```
plataforma-educativa/
├── backend/          # API REST (Node + Express + Prisma)
├── frontend/         # SPA (Angular 18)
├── docker-compose.yml# Orquestación de contenedores
└── ...
```

## ⚙️ Requisitos Previos

Asegúrate de tener instalados los siguientes componentes antes de iniciar el proyecto:
- **Docker** y **Docker Compose**
- *(Opcional, para desarrollo local)* Node.js v20+ y NPM

## 🛠️ Cómo Ejecutar el Proyecto (Vía Docker)

El proyecto está 100% dockerizado para su fácil despliegue y desarrollo. 

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/Alan-Cuenca/Plataforma-moddle.git
   cd Plataforma-moddle/plataforma-educativa
   ```

2. **Inicia los servicios**:
   Usa Docker Compose para levantar la base de datos (MySQL), el backend y el frontend.
   ```bash
   docker compose up -d --build
   ```

3. **Migraciones de la Base de Datos**:
   Una vez que el contenedor de backend esté corriendo y la base de datos esté lista, aplica las migraciones de Prisma para generar el esquema:
   ```bash
   docker compose exec backend npx prisma migrate deploy
   ```

4. **Acceso a la plataforma**:
   - **Frontend (Interfaz Gráfica)**: [http://localhost:4200](http://localhost:4200)
   - **Backend (API)**: [http://localhost:3000](http://localhost:3000)

## 🔑 Cuentas de Acceso de Prueba
Durante el desarrollo, puedes registrar un nuevo usuario desde la pantalla principal, o acceder usando credenciales de administrador (si están sembradas en la base de datos).

## 🔒 Roles y Funcionalidades
La plataforma opera con un sistema de autorización robusto (JWT y guards de Angular):
- **ADMIN**: Acceso total al dashboard gerencial. Puede crear, editar y eliminar Materias, Estudiantes, Profesores, Carreras y Matrículas de forma directa.
- **PROFESOR**: Puede visualizar y gestionar sus respectivos "Grupos de Clase" y el rendimiento de los alumnos.
- **ESTUDIANTE**: Tiene un entorno limpio para visualizar sus materias inscritas (Kárdex), su historial académico y el progreso semestral.

## 🧑‍💻 Decisiones Arquitectónicas

- **Clean Architecture (Backend)**: Permite que el código esté altamente desacoplado, haciendo que sea extremadamente fácil reemplazar dependencias (ej. cambiar de MySQL a Postgres, o cambiar la librería de encriptado).
- **Inyección de Dependencias**: Tanto en Angular como en Node.js, garantizando pruebas unitarias facilitadas y modularidad.
- **Transacciones ACID**: Usamos las transacciones interconectadas de Prisma (`prisma.$transaction`) al crear estudiantes o profesores para asegurar que se cree atómicamente la cuenta base (`Usuario`) enlazada a las tablas específicas del rol, manteniendo la integridad referencial.
- **Angular Signals**: Aprovechando Angular 18, reemplazamos gran parte del manejo de observables complejos por Signals (como `loading`, `materias()`, `isAdmin()`), reduciendo la sobrecarga de suscripciones (RxJS) y mejorando el rendimiento.

---
*Desarrollado para la gestión eficiente, robusta y escalable de ecosistemas universitarios.*
