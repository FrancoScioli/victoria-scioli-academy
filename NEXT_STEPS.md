# 🚧 Próximos Pasos Técnicos - Victoria Scioli Academy

## Funcionalidades a Implementar

Esta es una lista priorizada de las funcionalidades que faltan para completar la plataforma.

---

## 🔴 PRIORIDAD ALTA (Esenciales para MVP)

### 1. Panel de Administración Completo
**Tiempo estimado:** 2-3 días

**Tareas:**
- [ ] Crear página `/admin/dashboard`
- [ ] Diseño de interfaz para gestión de cursos
- [ ] Formularios para crear/editar cursos, módulos y videos
- [ ] Subida de thumbnails (imágenes)
- [ ] Vista previa de cursos antes de publicar
- [ ] Estadísticas básicas (usuarios, cursos, videos)

**Componentes a crear:**
```
/admin
  /dashboard
  /cursos
    /nuevo
    /[id]/editar
    /[id]/modulos
      /nuevo
      /[id]/editar
      /[id]/videos
        /nuevo
        /[id]/editar
  /usuarios
  /suscripciones
```

---

### 2. Página de Cursos para Usuarios
**Tiempo estimado:** 2 días

**Tareas:**
- [ ] Crear página `/cursos`
- [ ] Listar todos los cursos disponibles
- [ ] Filtros por nivel, categoría
- [ ] Cards de cursos con preview
- [ ] Indicador de progreso si ya inició el curso
- [ ] Lock/Unlock según suscripción

**Mockup básico:**
```
+------------------+  +------------------+  +------------------+
|                  |  |                  |  |                  |
|   [Thumbnail]    |  |   [Thumbnail]    |  |   [Thumbnail]    |
|                  |  |                  |  |                  |
|  Título Curso    |  |  Título Curso    |  |  Título Curso    |
|  12 videos       |  |  8 videos        |  |  20 videos       |
|  ⭐ Gratis       |  |  🔒 Premium      |  |  ⭐ Gratis       |
|                  |  |                  |  |                  |
| [Ver Curso]      |  | [Suscribirse]    |  | [Continuar 50%]  |
+------------------+  +------------------+  +------------------+
```

---

### 3. Reproductor de Videos con Progreso
**Tiempo estimado:** 1-2 días

**Tareas:**
- [ ] Crear página `/cursos/[slug]/videos/[id]`
- [ ] Integrar reproductor (react-player)
- [ ] Guardar progreso automáticamente cada 10 segundos
- [ ] Marcar como completado cuando llegue al 90%
- [ ] Sidebar con lista de videos del curso
- [ ] Navegación siguiente/anterior
- [ ] Sección de comentarios debajo del video

**Layout:**
```
+--------------------------------+------------------+
|                                |                  |
|                                | Lista de Videos  |
|       VIDEO PLAYER             | ✓ 1. Intro       |
|                                |   2. Ejercicio 1 |
|                                | ✓ 3. Postura     |
|                                |                  |
+--------------------------------+------------------+
|                                                   |
| Título del Video                                 |
| Descripción...                                   |
|                                                   |
| Sección de Comentarios                           |
| [Agregar comentario...]                          |
|                                                   |
+---------------------------------------------------+
```

---

### 4. Integración de Pagos
**Tiempo estimado:** 3-4 días

#### A. MercadoPago (Argentina)

**Documentación:** https://www.mercadopago.com.ar/developers

**Pasos:**
1. Crear cuenta de vendedor
2. Obtener Access Token
3. Crear endpoint `/api/payments/mercadopago/create`
4. Implementar webhooks para actualizar suscripción
5. Página de checkout

**Backend - Ejemplo básico:**
```typescript
// backend/src/payments/mercadopago.service.ts

import { Injectable } from '@nestjs/common';
import * as mercadopago from 'mercadopago';

@Injectable()
export class MercadoPagoService {
  constructor() {
    mercadopago.configure({
      access_token: process.env.MERCADOPAGO_ACCESS_TOKEN,
    });
  }

  async createSubscription(userId: string, plan: 'MONTHLY' | 'ANNUAL') {
    const price = plan === 'MONTHLY' ? 12000 : 120000;

    const preference = {
      items: [
        {
          title: `Victoria Scioli Academy - Plan ${plan}`,
          unit_price: price,
          quantity: 1,
        },
      ],
      back_urls: {
        success: `${process.env.FRONTEND_URL}/payment/success`,
        failure: `${process.env.FRONTEND_URL}/payment/failure`,
        pending: `${process.env.FRONTEND_URL}/payment/pending`,
      },
      auto_return: 'approved',
      metadata: {
        userId,
        plan,
      },
    };

    const response = await mercadopago.preferences.create(preference);
    return response.body;
  }

  async handleWebhook(data: any) {
    // Actualizar suscripción en BD
  }
}
```

#### B. PayPal (Internacional)

**Documentación:** https://developer.paypal.com/

Similar a MercadoPago pero para audiencia internacional.

---

### 5. Sistema de Email
**Tiempo estimado:** 1-2 días

**Usar:** Resend o SendGrid

**Emails necesarios:**
- [ ] Verificación de email al registrarse
- [ ] Bienvenida después de registrarse
- [ ] Confirmación de pago
- [ ] Recordatorio de suscripción próxima a vencer
- [ ] Notificación de nuevo contenido

**Ejemplo con Resend:**

```bash
npm install resend
```

```typescript
// backend/src/email/email.service.ts

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendWelcomeEmail(email: string, name: string) {
  await resend.emails.send({
    from: 'Victoria Scioli Academy <noreply@victoriascioli.com>',
    to: email,
    subject: '¡Bienvenido a Victoria Scioli Academy!',
    html: `<h1>Hola ${name}</h1><p>Gracias por unirte...</p>`,
  });
}
```

---

## 🟡 PRIORIDAD MEDIA (Importantes pero no bloqueantes)

### 6. Búsqueda de Videos/Cursos
**Tiempo estimado:** 1 día

- [ ] Barra de búsqueda en navbar
- [ ] Endpoint de búsqueda en backend
- [ ] Búsqueda por título, descripción, tags

---

### 7. Perfil de Usuario
**Tiempo estimado:** 1 día

- [ ] Página `/perfil`
- [ ] Editar nombre, foto
- [ ] Cambiar contraseña
- [ ] Ver historial de pagos
- [ ] Cancelar suscripción

---

### 8. Dashboard de Progreso
**Tiempo estimado:** 1-2 días

- [ ] Página `/mi-progreso`
- [ ] Cursos en progreso
- [ ] Porcentaje de completitud
- [ ] Estadísticas: minutos vistos, videos completados
- [ ] Certificados (próximamente)

---

### 9. Certificados de Finalización
**Tiempo estimado:** 2 días

- [ ] Generar PDF con nombre del alumno
- [ ] Validar que completó todos los videos
- [ ] Página para descargar certificado
- [ ] (Opcional) Verificación de autenticidad

**Librería recomendada:** `pdfkit` o `puppeteer`

---

## 🟢 PRIORIDAD BAJA (Nice to have)

### 10. Sistema de Notificaciones
- [ ] Notificaciones push
- [ ] Badge de "Nuevo contenido"
- [ ] Email digest semanal

---

### 11. Comunidad / Foro
- [ ] Foro de discusión
- [ ] Q&A por curso
- [ ] Sistema de likes/upvotes

---

### 12. Live Classes Integration
- [ ] Integración con Zoom o similar
- [ ] Calendario de clases en vivo
- [ ] Grabaciones automáticas

---

## 🎨 Mejoras de UI/UX

### 13. Diseño Personalizado para Victoria Scioli
**Tiempo estimado:** 2-3 días

Basándote en la identidad visual de Victoria (linktr.ee/victoriascioli):

**Tareas:**
- [ ] Definir paleta de colores
- [ ] Elegir tipografías
- [ ] Crear logo/branding
- [ ] Diseñar hero section personalizado
- [ ] Componentes custom (buttons, cards, etc.)
- [ ] Animaciones y transiciones

---

### 14. Responsive Design
**Tiempo estimado:** 1-2 días

- [ ] Optimizar para móviles
- [ ] Menú hamburguesa
- [ ] Reproductor responsive
- [ ] Touch gestures

---

### 15. Loading States y Error Handling
**Tiempo estimado:** 1 día

- [ ] Skeletons mientras carga
- [ ] Error boundaries
- [ ] Página 404 custom
- [ ] Mensajes de error amigables

---

## 🔐 Seguridad y Optimización

### 16. Seguridad
- [ ] Rate limiting en API
- [ ] CSRF protection
- [ ] Sanitización de inputs
- [ ] Helmet.js para headers de seguridad
- [ ] Validación de archivos subidos

---

### 17. Performance
- [ ] Image optimization (next/image)
- [ ] Lazy loading de videos
- [ ] Caching de API responses
- [ ] CDN para assets estáticos

---

### 18. SEO
- [ ] Meta tags dinámicos
- [ ] Sitemap.xml
- [ ] Schema.org markup
- [ ] Open Graph images
- [ ] robots.txt

---

## 📱 PWA (Progressive Web App)
**Tiempo estimado:** 1 día

- [ ] Manifest.json
- [ ] Service worker
- [ ] Offline fallback
- [ ] Installable como app

---

## 🧪 Testing

### 19. Tests
- [ ] Unit tests (Jest)
- [ ] Integration tests (Supertest)
- [ ] E2E tests (Playwright)
- [ ] CI/CD pipeline

---

## 📊 Analytics

### 20. Analytics e Insights
- [ ] Google Analytics
- [ ] Mixpanel o Amplitude
- [ ] Dashboard de métricas
- [ ] A/B testing

---

## 🚀 Roadmap Sugerido

### Sprint 1 (Semana 1-2): MVP Core
- Panel Admin básico
- Página de cursos
- Reproductor de videos
- Sistema de progreso

### Sprint 2 (Semana 3-4): Monetización
- Integración MercadoPago
- Sistema de emails
- Perfil de usuario

### Sprint 3 (Semana 5-6): UX
- Diseño personalizado
- Búsqueda
- Dashboard de progreso
- Responsive design

### Sprint 4 (Semana 7-8): Optimización
- SEO
- Performance
- Analytics
- Tests básicos

---

## 💡 Recomendaciones

1. **Empieza simple:** No intentes implementar todo a la vez
2. **Valida con usuarios:** Consigue 5-10 beta testers
3. **Itera rápido:** Mejor lanzar rápido y mejorar que tardar meses
4. **Prioriza según feedback:** Los usuarios te dirán qué es importante

---

¿Por dónde empezar? Te recomiendo:
1. Panel Admin (para que Victoria pueda subir contenido)
2. Página de cursos
3. Reproductor de videos
4. Integración de pagos

Una vez tengas esto, ya puedes lanzar y conseguir tus primeros alumnos pagos 🚀
