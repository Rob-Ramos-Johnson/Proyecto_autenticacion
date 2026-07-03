# Hybrid Auth System

## Instalación

1. npm install
2. Crear archivo .env basado en .env.example
3. npm run dev

## Endpoints

- POST /api/v1/auth/register
- POST /api/v1/auth/login
- GET /api/v1/auth/github
- GET /api/v1/auth/session
- POST /api/v1/auth/logout
- GET /api/v1/profile
- GET /api/v1/admin

# PROYECTO FINAL
## Sistema de Autenticación Híbrido con Node.js

---

# 1. PRESENTACIÓN GENERAL DEL PROYECTO

Este proyecto consiste en el desarrollo de un sistema de autenticación híbrido utilizando Node.js, Express y MongoDB.

El sistema implementa múltiples estrategias de autenticación:

- Login local con Passport.js
- Autenticación basada en JWT
- Manejo de sesiones con express-session + MongoDB
- Autenticación OAuth con GitHub

El objetivo principal es construir una arquitectura segura, escalable y modular que permita gestionar usuarios, roles y acceso a rutas protegidas.

---

# OBJETIVOS DEL SISTEMA

- Implementar registro y login de usuarios
- Integrar autenticación local y OAuth
- Manejar sesiones persistentes con MongoDB
- Implementar JWT para autenticación stateless
- Proteger rutas según autenticación y roles
- Aplicar buenas prácticas de seguridad

---

# 2. ARQUITECTURA DEL PROYECTO

## Estructura de carpetas

src/
│
├── config/
│   ├── db.js
│   ├── passport.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│
├── models/
│   ├── User.js
│
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│
├── strategies/
│   ├── local.strategy.js
│   ├── github.strategy.js
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── role.middleware.js
│
├── utils/
│   ├── generateToken.js
│
├── app.js
└── server.js

---

# EXPLICACIÓN POR CAPAS

Config: configuración de base de datos y Passport.js  
Models: esquemas de MongoDB (User)  
Controllers: lógica de negocio (auth, users)  
Routes: endpoints de la API  
Strategies: autenticación local y OAuth (GitHub)  
Middlewares: protección de rutas y control de roles  
Utils: generación de JWT  

---

# FLUJO DE AUTENTICACIÓN

1. Usuario se registra o inicia sesión  
2. Passport valida credenciales  
3. Se genera JWT  
4. Se envía al cliente (cookie httpOnly)  
5. Middleware valida token en rutas protegidas  
6. Se controla acceso por roles  

---

# 3. IMPLEMENTACIÓN TÉCNICA

---

# REGISTRO DE USUARIO

## Endpoint
POST /api/v1/auth/register

## Request
```json
{
  "username": "test",
  "email": "test3@gmail.com",
  "password": "123456"
}
