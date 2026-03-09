# 📚 Páginas de Cursos - Instrucciones de Instalación

## 📦 Archivos Incluidos

Este ZIP contiene las nuevas páginas para que los usuarios puedan ver y acceder a cursos:

```
frontend/src/
├── app/
│   ├── page.tsx                    # ✏️ REEMPLAZAR - Home actualizado con Navbar
│   └── cursos/
│       ├── page.tsx                # ✨ NUEVO - Listado de cursos
│       └── [slug]/
│           └── page.tsx            # ✨ NUEVO - Detalle de curso individual
│
└── components/
    └── Navbar.tsx                  # ✨ NUEVO - Navbar reutilizable
```

## 🚀 Cómo Instalar

### Opción 1: Manual (Recomendado)

1. **Descomprime** el ZIP
2. **Copia los archivos** a tu proyecto:

```bash
# Desde la carpeta descomprimida:

# Copiar página de listado de cursos
cp frontend/src/app/cursos/page.tsx TU_PROYECTO/frontend/src/app/cursos/

# Copiar página de detalle de curso
mkdir -p TU_PROYECTO/frontend/src/app/cursos/[slug]
cp frontend/src/app/cursos/[slug]/page.tsx TU_PROYECTO/frontend/src/app/cursos/[slug]/

# Copiar Navbar
cp frontend/src/components/Navbar.tsx TU_PROYECTO/frontend/src/components/

# REEMPLAZAR home page (tiene Navbar agregado)
cp frontend/src/app/page.tsx TU_PROYECTO/frontend/src/app/page.tsx
```

3. **Reinicia** el servidor de desarrollo:
```bash
cd frontend
npm run dev
```

### Opción 2: Script Automático

```bash
#!/bin/bash
# Ejecutar desde la raíz de tu proyecto

ORIGEN="ruta/al/zip/descomprimido"

# Copiar archivos
cp -r $ORIGEN/frontend/src/app/cursos frontend/src/app/
cp $ORIGEN/frontend/src/components/Navbar.tsx frontend/src/components/
cp $ORIGEN/frontend/src/app/page.tsx frontend/src/app/

echo "✅ Archivos copiados exitosamente"
```

## 🧪 Verificar Instalación

1. Abre tu navegador en `http://localhost:3000`
2. Verifica que el **Navbar** aparece arriba
3. Haz click en **"Cursos"**
4. Deberías ver la página de listado de cursos
5. Click en cualquier curso → Deberías ver el detalle

## 📋 Requisitos

Estos archivos asumen que ya tienes:
- ✅ Backend corriendo en `http://localhost:4000`
- ✅ Base de datos configurada
- ✅ Al menos 1 curso creado desde el panel admin
- ✅ NextAuth configurado
- ✅ `react-hot-toast` instalado

## 🔧 Si Hay Errores

### Error: "Cannot find module '@/components/Navbar'"
```bash
# Verifica que el archivo esté en la ubicación correcta
ls frontend/src/components/Navbar.tsx
```

### Error: "apiClient is not defined"
Asegúrate de tener el archivo `frontend/src/lib/api-client.ts` del proyecto base.

### Error: No se muestran cursos
Verifica:
1. Backend está corriendo
2. Hay cursos creados en la BD
3. Los cursos están publicados (`published: true`)

## 📖 Documentación

Lee **CURSOS_PAGES_GUIDE.md** para:
- Descripción completa de funcionalidades
- Cómo personalizar las páginas
- Mejoras futuras sugeridas
- Sistema de control de acceso

## 🆘 Soporte

Si tienes problemas:
1. Revisa la consola del navegador (F12)
2. Revisa la consola del backend
3. Verifica que las rutas estén correctas
4. Asegúrate de tener todos los archivos del proyecto base

## ✅ Checklist Post-Instalación

- [ ] Navbar aparece en todas las páginas
- [ ] `/cursos` muestra listado de cursos
- [ ] Puedo filtrar cursos (Todos/Gratis/Premium)
- [ ] Click en curso → Muestra detalle
- [ ] Acordeón de módulos funciona
- [ ] Control de acceso funciona (cursos premium bloqueados)
- [ ] Si estoy logueado, veo mi nombre en navbar
- [ ] Dropdown de usuario funciona

---

**¡Disfruta las nuevas páginas de cursos! 🎹**
