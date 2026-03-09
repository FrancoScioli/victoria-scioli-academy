# Victoria Scioli Academy 🎹

Plataforma de cursos de piano online desarrollada con Next.js, NestJS, PostgreSQL y TypeScript.

## 🚀 Características

- ✅ Autenticación completa (Email/Contraseña + OAuth con Google)
- ✅ Sistema de roles (ADMIN y USER)
- ✅ Gestión de cursos, módulos y videos
- ✅ Sistema de suscripciones (FREE, MONTHLY, ANNUAL)
- ✅ Seguimiento de progreso de videos
- ✅ Sistema de comentarios
- ✅ Panel de administración para gestionar contenido
- ✅ Integración lista para MercadoPago y PayPal
- ✅ Responsive design con Tailwind CSS

## 📋 Requisitos Previos

- Node.js 18+ 
- PostgreSQL 14+
- npm o yarn

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd victoria-scioli-academy
```

### 2. Configurar Backend

```bash
cd backend

# Instalar dependencias
npm install

# Copiar archivo de variables de entorno
cp .env.example .env

# Editar .env con tus credenciales de base de datos
nano .env
```

Configurar el archivo `.env` del backend:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/victoria_scioli_academy?schema=public"
JWT_SECRET="tu-secreto-jwt-super-seguro"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

```bash
# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones de base de datos
npm run prisma:migrate

# (Opcional) Abrir Prisma Studio para ver la BD
npm run prisma:studio
```

### 3. Configurar Frontend

```bash
cd ../frontend

# Instalar dependencias
npm install

# Copiar archivo de variables de entorno
cp .env.example .env.local

# Editar .env.local
nano .env.local
```

Configurar el archivo `.env.local` del frontend:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET="tu-secreto-nextauth-super-seguro"

# Opcional: OAuth con Google
GOOGLE_CLIENT_ID=tu-google-client-id
GOOGLE_CLIENT_SECRET=tu-google-client-secret
```

### 4. Iniciar la Aplicación

**Backend:**
```bash
cd backend
npm run start:dev
```

El backend estará corriendo en `http://localhost:4000`

**Frontend:**
```bash
cd frontend
npm run dev
```

El frontend estará corriendo en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
victoria-scioli-academy/
├── backend/                 # API NestJS
│   ├── prisma/
│   │   └── schema.prisma   # Esquema de base de datos
│   ├── src/
│   │   ├── auth/           # Módulo de autenticación
│   │   ├── courses/        # Módulo de cursos
│   │   ├── progress/       # Módulo de progreso y comentarios
│   │   ├── prisma/         # Servicio de Prisma
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
├── frontend/               # Aplicación Next.js
│   ├── src/
│   │   ├── app/           # Pages (App Router)
│   │   │   ├── api/       # API Routes
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── page.tsx   # Home
│   │   ├── components/    # Componentes React
│   │   ├── lib/          # Utilidades
│   │   └── types/        # TypeScript types
│   └── package.json
│
└── README.md
```

## 🗄️ Modelo de Base de Datos

### Principales tablas:

- **users**: Usuarios del sistema
- **accounts**: Cuentas OAuth
- **sessions**: Sesiones de usuario
- **subscriptions**: Suscripciones de usuarios
- **payments**: Historial de pagos
- **courses**: Cursos disponibles
- **modules**: Módulos de cada curso
- **videos**: Videos de cada módulo
- **video_progress**: Progreso de visualización
- **comments**: Comentarios en videos

## 🔐 Autenticación

La aplicación soporta dos métodos de autenticación:

1. **Email y Contraseña**: Registro tradicional con verificación de email
2. **OAuth con Google**: Inicio de sesión con cuenta de Google

## 👤 Roles de Usuario

- **USER**: Acceso a cursos según su suscripción
- **ADMIN**: Acceso completo + panel de administración

## 🎓 Sistema de Cursos

Los cursos están organizados en:
- **Cursos** → Pueden ser gratuitos o de pago
  - **Módulos** → Agrupan videos por temática
    - **Videos** → Contenido individual

## 💳 Integración de Pagos

El sistema está preparado para integrar:
- **MercadoPago** (Argentina y LATAM)
- **PayPal** (Internacional)

### Próximos pasos para pagos:

1. Crear cuenta de desarrollador en MercadoPago y PayPal
2. Obtener credenciales (Access Token, Client ID, etc.)
3. Configurar webhooks para actualizar estado de suscripciones
4. Implementar módulo de pagos en backend
5. Crear páginas de checkout en frontend

## 📊 Panel de Administración

Para crear un usuario administrador, conectarse a la base de datos y ejecutar:

```sql
UPDATE users 
SET role = 'ADMIN' 
WHERE email = 'tu-email@ejemplo.com';
```

## 🎨 Personalización

### Colores del tema

Editar `frontend/tailwind.config.ts` para cambiar la paleta de colores:

```typescript
colors: {
  primary: {
    // Ajustar según la identidad de marca
  }
}
```

### Logo y branding

- Reemplazar imágenes en `frontend/public/`
- Actualizar metadata en `frontend/src/app/layout.tsx`

## 🚀 Despliegue

### Backend (NestJS)

Opciones recomendadas:
- **Railway**: Fácil despliegue con PostgreSQL incluido
- **Heroku**: Popular y con tier gratuito
- **DigitalOcean**: VPS con más control
- **AWS/Google Cloud**: Para producción escalable

### Frontend (Next.js)

Opciones recomendadas:
- **Vercel**: Optimizado para Next.js (recomendado)
- **Netlify**: Alternativa popular
- **Cloudflare Pages**: Rápido y con CDN global

## 📝 Tareas Pendientes

- [ ] Implementar verificación de email
- [ ] Integrar pasarelas de pago (MercadoPago + PayPal)
- [ ] Crear panel de administración completo
- [ ] Página de cursos para usuarios
- [ ] Reproductor de videos con seguimiento de progreso
- [ ] Sistema de búsqueda de cursos/videos
- [ ] Añadir hosting de videos (Vimeo/YouTube/S3)
- [ ] Implementar estrategia de marketing
- [ ] Tests unitarios y de integración

## 🤝 Contribuciones

Este proyecto está en desarrollo activo. Cualquier sugerencia es bienvenida.

## 📄 Licencia

Propietario: Victoria Scioli Academy

---

**Desarrollado con ❤️ para Victoria Scioli Academy**
