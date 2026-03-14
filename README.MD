# 💻 David Busso | Portfolio & Blog

Sitio web personal desarrollado en **React** para presentar mi perfil como Front-End Developer, mostrar proyectos reales y compartir mi proceso de aprendizaje en desarrollo web.

---

## 🚀 Tecnologías utilizadas

- **React 18** – Interfaz basada en componentes
- **Vite** – Build y dev server
- **React Router 6** – Rutas (/, /blog, /blog/:slug)
- **CSS** – Estilos globales, modo claro/oscuro, responsive (Mobile First, Flexbox)

---

## 📂 Estructura del proyecto (React)

```
src/
├── components/     # Layout, Header, Footer, ProjectCard, BlogCard, WhatsAppButton
├── data/           # posts.js, projects.js (datos para blog y proyectos)
├── pages/          # Home, Blog, Post
├── App.jsx         # Rutas
├── main.jsx        # Entrada de la app
└── index.css       # Estilos globales
public/
└── img/            # Imágenes (se sirven en /img/...)
```

---

## 🛠 Cómo ejecutar

**Requisitos:** Node.js 18+ y npm.

```bash
# Instalar dependencias
npm install

# Modo desarrollo (abre http://localhost:5173)
npm run dev

# Build para producción (genera la carpeta dist/)
npm run build

# Vista previa del build
npm run preview
```

Si despliegas en **GitHub Pages** en un repositorio de proyecto (ej. `usuario.github.io/Blog/`), edita `vite.config.js` y cambia `base: '/'` por `base: '/Blog/'` antes de hacer `npm run build`.

---

## ✏ Cómo añadir un nuevo post al blog

1. Abre `src/data/posts.js`.
2. Añade un objeto al array `posts` con:
   - `slug`: URL del artículo (ej. `mi-nuevo-post`) → quedará en `/blog/mi-nuevo-post`
   - `title`: Título
   - `excerpt`: Resumen que se ve en la lista del blog
   - `date`: Fecha (ej. `'2024-02-01'`)
   - `content`: Array de strings, cada uno es un párrafo

Ejemplo:

```js
{
  slug: 'segundo-articulo',
  title: 'Mi segundo artículo',
  excerpt: 'Un resumen corto...',
  date: '2024-02-01',
  content: [
    'Primer párrafo del artículo...',
    'Segundo párrafo...',
  ],
}
```

---

## ✨ Funcionalidades

- Navegación con React Router (sin recargar la página)
- Modo oscuro con persistencia en `localStorage`
- Scroll suave a secciones (Sobre mí, Proyectos, Contacto) desde el header
- Botón flotante de WhatsApp que aparece al hacer scroll
- Diseño responsive y accesible (enlaces con `rel="noopener noreferrer"`, `aria-label` donde aplica)

---

## 📌 Proyectos destacados

### 🔹 Busso Motos
Sitio web para concesionaria de motos, completamente responsive.

🔗 Ver online: https://davidbusso95.github.io/bussomotos-web/

### 🔹 Inversor App
Aplicación web para seguimiento de inversiones con lógica en JavaScript y almacenamiento local.

🔗 Ver online: https://davidbusso95.github.io/inversor-app/

### 🔹 Gotas de Luz
Sitio web para organización sin ánimo de lucro.

🔗 Ver online: https://davidbusso95.github.io/Gotas-de-luz-web/

---

## 📬 Contacto

- GitHub: https://github.com/davidbusso95
- LinkedIn: https://www.linkedin.com/in/david-busso/

---

© 2026 David Busso
