# 🎹 Victoria Scioli Academy - Inicio Rápido

## ¿Qué tenés en este proyecto?

✅ **Backend completo en NestJS** con:
- Sistema de autenticación (email/password + OAuth Google)
- API REST completa para cursos, videos, usuarios
- Base de datos PostgreSQL con Prisma ORM
- Sistema de roles (ADMIN y USER)
- Gestión de suscripciones
- Sistema de progreso y comentarios

✅ **Frontend completo en Next.js 14** con:
- Página principal (landing)
- Login y registro
- Preparado para panel admin
- Preparado para vista de cursos
- Integración con NextAuth
- Tailwind CSS configurado

✅ **Documentación completa**:
- README.md - Guía principal
- NEXT_STEPS.md - Próximos pasos técnicos
- VIDEO_HOSTING_GUIDE.md - Guía de hosting de videos
- MARKETING_STRATEGY.md - Estrategia de marketing completa

---

## 🚀 Instalación Rápida (5 minutos)

### Opción A: Script Automático (Recomendado)

```bash
# Dar permisos al script
chmod +x setup.sh

# Ejecutar script de setup
./setup.sh

# El script instalará todo automáticamente
```

### Opción B: Manual

**1. Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Edita .env con tus datos de PostgreSQL
npx prisma generate
npx prisma migrate dev
```

**2. Frontend:**
```bash
cd frontend
npm install
cp .env.example .env.local
# Edita .env.local si es necesario
```

---

## 🎬 Ejecutar el Proyecto

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```
→ Backend corriendo en http://localhost:4000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
→ Frontend corriendo en http://localhost:3000

---

## 🗄️ Configurar Base de Datos PostgreSQL

### Opción 1: PostgreSQL Local

**Instalar PostgreSQL:**
- macOS: `brew install postgresql`
- Ubuntu: `sudo apt install postgresql`
- Windows: Descargar de postgresql.org

**Crear base de datos:**
```sql
CREATE DATABASE victoria_scioli_academy;
```

**Configurar .env:**
```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/victoria_scioli_academy?schema=public"
```

### Opción 2: PostgreSQL en la Nube (Más fácil)

**Recomendado para desarrollo:**
- **Supabase** (gratis): https://supabase.com
- **Neon** (gratis): https://neon.tech
- **Railway** (gratis con límites): https://railway.app

Solo copias la URL de conexión y la pegas en el .env

---

## 👨‍💼 Crear Usuario Administrador

Una vez que el proyecto esté corriendo:

1. Regístrate normalmente en http://localhost:3000/register
2. Conectate a tu base de datos y ejecuta:

```sql
UPDATE users 
SET role = 'ADMIN' 
WHERE email = 'tu-email@ejemplo.com';
```

¡Listo! Ahora ese usuario tiene permisos de administrador.

---

## 📂 Estructura de Archivos

```
victoria-scioli-academy/
│
├── backend/                    # API NestJS
│   ├── prisma/
│   │   └── schema.prisma      # Modelo de base de datos
│   ├── src/
│   │   ├── auth/              # Autenticación
│   │   ├── courses/           # Cursos y videos
│   │   ├── progress/          # Progreso y comentarios
│   │   └── main.ts
│   └── package.json
│
├── frontend/                   # App Next.js
│   ├── src/
│   │   ├── app/               # Páginas
│   │   │   ├── page.tsx       # Home
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── components/        # Componentes React
│   │   └── lib/              # Utilidades
│   └── package.json
│
├── README.md                   # Documentación principal
├── NEXT_STEPS.md              # Próximos pasos técnicos
├── VIDEO_HOSTING_GUIDE.md     # Guía de videos
├── MARKETING_STRATEGY.md      # Estrategia de marketing
└── setup.sh                   # Script de instalación
```

---

## 🎯 Próximos Pasos Sugeridos

### Semana 1-2: Funcionalidades Core
1. **Panel de Administración**
   - Crear interfaz para subir cursos
   - Formularios para agregar videos
   - Ver: `NEXT_STEPS.md` → Sección "Panel de Administración"

2. **Página de Cursos**
   - Lista de cursos disponibles
   - Ver: `NEXT_STEPS.md` → Sección "Página de Cursos"

3. **Reproductor de Videos**
   - Integrar reproductor
   - Sistema de progreso
   - Ver: `NEXT_STEPS.md` → Sección "Reproductor de Videos"

### Semana 3-4: Monetización
4. **Integración de Pagos**
   - MercadoPago (Argentina)
   - PayPal (Internacional)
   - Ver: `NEXT_STEPS.md` → Sección "Integración de Pagos"

5. **Sistema de Emails**
   - Verificación de email
   - Confirmación de pago
   - Ver: `NEXT_STEPS.md` → Sección "Sistema de Email"

### Semana 5-6: Diseño
6. **Personalización Visual**
   - Colores de marca de Victoria
   - Logo y branding
   - Responsive design
   - Ver: `NEXT_STEPS.md` → Sección "Diseño Personalizado"

---

## 🎥 Hosting de Videos

Debes decidir dónde alojar los videos de los cursos.

**Recomendación:** Vimeo Pro ($20/mes)
- Profesional
- Sin anuncios
- Videos privados
- Fácil integración

Ver guía completa en: `VIDEO_HOSTING_GUIDE.md`

---

## 📱 Marketing

Una vez que la plataforma esté lista, necesitarás usuarios.

**Estrategia completa en:** `MARKETING_STRATEGY.md`

**Resumen:**
- Instagram como canal principal
- Contenido gratuito para atraer
- Curso básico gratis como lead magnet
- Plan mensual y anual de pago

---

## 🐛 Troubleshooting

### Error: "Cannot connect to database"
→ Verifica que PostgreSQL esté corriendo y las credenciales en .env sean correctas

### Error: "Module not found"
→ Ejecuta `npm install` en backend y frontend

### Error: "Port 3000 already in use"
→ Mata el proceso: `lsof -ti:3000 | xargs kill -9`

### Error al hacer migraciones
→ Elimina la carpeta `prisma/migrations/` y ejecuta `npx prisma migrate dev --name init` de nuevo

---

## 📞 ¿Necesitas Ayuda?

Si tienes dudas sobre:
- **Configuración técnica** → Revisa README.md
- **Próximos desarrollos** → Revisa NEXT_STEPS.md
- **Videos** → Revisa VIDEO_HOSTING_GUIDE.md
- **Marketing** → Revisa MARKETING_STRATEGY.md

---

## ✅ Checklist de Lanzamiento

Antes de lanzar al público:

**Técnico:**
- [ ] Base de datos configurada
- [ ] Videos hosteados
- [ ] Pagos funcionando
- [ ] Emails configurados
- [ ] Panel admin completo
- [ ] Responsive design
- [ ] SEO básico

**Contenido:**
- [ ] Al menos 1 curso completo
- [ ] Curso básico gratuito
- [ ] Thumbnails profesionales
- [ ] Descripciones completas

**Marketing:**
- [ ] Landing page atractiva
- [ ] Instagram activo
- [ ] Lead magnet preparado
- [ ] Email sequence lista
- [ ] Precios definidos

---

## 🎊 ¡Felicitaciones!

Ya tenés la base completa para lanzar **Victoria Scioli Academy**.

Ahora es momento de:
1. Configurar todo
2. Agregar contenido
3. Personalizar el diseño
4. ¡Conseguir los primeros alumnos!

**¡Éxitos con el lanzamiento! 🚀🎹**
