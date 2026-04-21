# 🐟 Atunes Premium - Frontend

Un frontend moderno y hermoso construido con **Next.js 16** que muestra una colección de atunes con elegantes tarjetas interactivas.

## 🚀 Características

- **Home atractivo** con hero section y información sobre los productos
- **Catálogo de Atunes** con tarjetas interactivas y responsivas
- **Página de detalles** para cada atún con información completa
- **Diseño moderno** con gradientes, animaciones y efectos hover
- **Navegación fluida** entre páginas
- **Conexión con API backend** para obtener datos dinámicos
- **Interfaz mobile-friendly** completamente responsiva

## 📋 Requisitos previos

- Node.js 18+ instalado
- Backend corriendo en `http://localhost:3000` (ver instrucciones del backend)

## 🛠️ Instalación

1. **Instalar dependencias:**

```bash
npm install
```

2. **Configurar variables de entorno:**

El archivo `.env.local` ya está configurado para usar `http://localhost:3000` como URL del backend.

Si necesitas cambiar la URL del backend, edita el archivo `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## ▶️ Ejecutar el proyecto

### Modo desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Modo producción:

```bash
npm run build
npm start
```

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── layout.js           # Layout principal con navegación
│   ├── page.js             # Página de inicio (Home)
│   ├── atunes/
│   │   └── page.js         # Catálogo de atunes con tarjetas
│   └── globals.css         # Estilos globales
├── blog/
│   └── [id]/
│       └── page.js         # Página de detalles del atún
```

## 🎨 Páginas disponibles

### 🏠 Inicio (`/`)
- Hero section atractivo
- Información sobre las características
- CTA para navegar al catálogo

### 📦 Catálogo (`/atunes`)
- Grid de tarjetas de atunes
- Información: peso, origen, ID
- Animaciones al pasar el mouse
- Estadísticas generales
- Enlaces a detalles de cada atún

### 📄 Detalles (`/blog/[id]`)
- Información completa del atún
- Imagen/icono grande
- Sección de características
- Botones de acción

## 🔧 Configuración adicional

### Cambiar URL del backend

Si el backend está en otro puerto o servidor, edita `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://tu-servidor:puerto
```

## 🎯 Endpoints utilizados

El frontend consume los siguientes endpoints del backend:

- `GET /api/atunes` - Obtener lista de atunes
- `GET /api/atunes/:id` - Obtener detalles de un atún específico

## 🌐 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (últimas versiones)
- ✅ Responsive en mobile, tablet y desktop
- ✅ Animaciones suaves en todos los navegadores

## 📦 Tecnologías utilizadas

- **Next.js 16.2.4** - Framework de React
- **React 19.2.4** - Librería de UI
- **Tailwind CSS 4** - Framework de estilos
- **JavaScript moderno** - ES6+

## 🚨 Solución de problemas

### Error de conexión al backend

Si ves un mensaje de error "No se pudo cargar los atunes":

1. Verifica que el backend está corriendo en `http://localhost:3000`
2. Comprueba la consola del navegador (F12) para más detalles
3. Revisa que la URL en `.env.local` es correcta

### CORS errors

Si tienes errores CORS, verifica que el backend tiene CORS habilitado:

```javascript
app.use(cors());
```

### Styling no se aplica

Limpia la caché y reconstruye:

```bash
rm -rf .next
npm run build
npm run dev
```

## 📞 Soporte

Para reportar problemas o sugerencias, contacta con el equipo de desarrollo.

---

**Versión:** 1.0.0  
**Última actualización:** 2026
