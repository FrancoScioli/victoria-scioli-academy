# 📹 Guía de Hosting de Videos

## Opciones para Hostear Videos

Para la plataforma de Victoria Scioli Academy, hay varias opciones para hostear los videos de los cursos. Cada una tiene sus ventajas y desventajas.

---

## 1. Vimeo (Recomendado para MVP) ⭐

### Ventajas:
- ✅ Reproductor profesional y personalizable
- ✅ Sin anuncios
- ✅ Videos privados con control de dominio
- ✅ Analytics detallados
- ✅ Buena calidad de streaming adaptativo
- ✅ Fácil integración

### Desventajas:
- ❌ Costo mensual según plan
- ❌ Límites de almacenamiento y ancho de banda

### Planes:
- **Vimeo Plus**: $7/mes - 250GB/año
- **Vimeo Pro**: $20/mes - 1TB/año
- **Vimeo Business**: $50/mes - 5TB/año

### Integración:

```typescript
// En el componente de video
import ReactPlayer from 'react-player';

<ReactPlayer
  url="https://vimeo.com/12345678"
  controls
  width="100%"
  height="100%"
  config={{
    vimeo: {
      playerOptions: {
        byline: false,
        portrait: false,
        title: false
      }
    }
  }}
/>
```

---

## 2. YouTube (Privado/No listado)

### Ventajas:
- ✅ Gratis e ilimitado
- ✅ Infraestructura robusta
- ✅ Buen SEO (si haces videos públicos)

### Desventajas:
- ❌ Menos control sobre privacidad
- ❌ Puede aparecer contenido recomendado
- ❌ Marca de YouTube visible
- ❌ No tan profesional para plataforma de pago

### Recomendación:
No recomendado para contenido premium de pago.

---

## 3. AWS S3 + CloudFront + Video.js

### Ventajas:
- ✅ Control total
- ✅ Escalable
- ✅ Pay-as-you-go (pagas solo lo que usas)
- ✅ Muy profesional

### Desventajas:
- ❌ Requiere más configuración técnica
- ❌ Necesitas configurar CDN y streaming
- ❌ Costos pueden ser impredecibles si el tráfico crece

### Costos estimados:
- Almacenamiento: ~$0.023 por GB/mes
- Transfer: ~$0.09 por GB (primeros 10TB)
- CloudFront: ~$0.085 por GB

### Implementación básica:

1. **Backend - Generar URL firmada:**

```typescript
import * as AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
  region: process.env.AWS_REGION,
});

async function getSignedVideoUrl(videoKey: string) {
  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: videoKey,
    Expires: 3600, // 1 hora
  };

  return s3.getSignedUrl('getObject', params);
}
```

2. **Frontend - Reproductor:**

```typescript
import ReactPlayer from 'react-player';

<ReactPlayer
  url={signedUrl}
  controls
  width="100%"
  height="100%"
/>
```

---

## 4. Bunny.net Stream (Alternativa económica)

### Ventajas:
- ✅ Muy económico
- ✅ CDN global incluido
- ✅ Fácil integración
- ✅ DRM y protección de contenido

### Desventajas:
- ❌ Menos conocido que otras opciones
- ❌ Soporte limitado en español

### Precio:
- Storage: $0.005 por GB/mes
- Streaming: $0.01 por GB

---

## 🎯 Recomendación Final

Para **Victoria Scioli Academy**, te recomiendo comenzar con:

### Fase 1 - MVP (0-100 alumnos):
**Vimeo Pro** ($20/mes)
- Fácil de implementar
- Profesional
- Suficiente para comenzar
- Puedes migrar después si creces

### Fase 2 - Crecimiento (100-1000 alumnos):
**AWS S3 + CloudFront**
- Más control
- Costos predecibles a escala
- Mejor para optimizar costos a largo plazo

---

## 🔧 Implementación Actual en el Proyecto

El proyecto está preparado para cualquier opción:

1. En la base de datos, el campo `video.url` almacena la URL del video
2. El frontend usa `react-player` que soporta:
   - Vimeo
   - YouTube
   - URLs directas (MP4, etc.)
   - HLS, DASH

### Para cambiar de proveedor:

Solo necesitas actualizar las URLs en la base de datos. El reproductor se adaptará automáticamente.

---

## 📊 Control de Acceso

El proyecto ya tiene implementado:

✅ Verificación de suscripción activa
✅ Control de acceso por rol
✅ Videos privados solo para usuarios autorizados

Si usas Vimeo o AWS, asegúrate de:
1. No hacer los videos públicos
2. Usar URLs firmadas (AWS) o privacidad de dominio (Vimeo)
3. Implementar tokens de corta duración

---

## 🚀 Próximos Pasos

1. Decidir qué servicio usar (recomiendo Vimeo Pro para empezar)
2. Crear cuenta en el servicio elegido
3. Subir videos de prueba
4. Actualizar URLs en la base de datos
5. Probar reproducción en la plataforma

¿Necesitas ayuda con la integración específica? ¡Pregunta!
