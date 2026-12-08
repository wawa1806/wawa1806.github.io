# Cómo funciona este portafolio

Guía para entender el proyecto y mantenerlo. Primero el concepto formal, después la versión intuitiva y un ejemplo.

## 1. Qué es Astro

**Formal:** Astro es un *generador de sitios estáticos* (SSG). Al compilar (`npm run build`), ejecuta tu código **una sola vez, en tu computador o en GitHub Actions**, y produce archivos HTML/CSS planos en `dist/`. Al navegador llega HTML ya hecho, casi sin JavaScript.

**Intuitivo:** es como una plantilla de Word con combinación de correspondencia. Tú escribes los datos (Markdown) y el molde (componentes `.astro`), y Astro "imprime" una página HTML por cada combinación. El visitante solo ve las hojas impresas.

**Ejemplo:** `src/content/proyectos/es/memoria-llm.md` + el molde `src/views/ProjectDetail.astro` → `dist/proyectos/memoria-llm/index.html`.

## 2. Mapa del proyecto

```
astro.config.mjs          Configuración: URL del sitio e idiomas
src/
  content.config.ts       Esquema del contenido: qué campos lleva cada proyecto o lectura
  content/                ← AQUÍ editas el contenido
    proyectos/es/*.md     Un proyecto por archivo (español)
    proyectos/en/*.md     El mismo proyecto en inglés, con el MISMO nombre de archivo
    lecturas/*.md         Un libro o curso por archivo (la nota va en ambos idiomas)
    paginas/{es,en}/      Textos de "Sobre mí" y "Ahora"
  i18n/ui.ts              Textos de menús y botones en ambos idiomas + URLs de cada página
  lib/content.ts          Funciones que leen y ordenan el contenido
  layouts/Base.astro      Molde común: <head>, menú, selector de idioma, tema, pie
  components/             Piezas reutilizables (fila de proyecto, portada de lectura)
  assets/diagramas/       Diagramas SVG de 276×145 de cada proyecto destacado
  views/                  Moldes de cada tipo de página, reciben `lang`
  pages/                  Rutas: cada archivo aquí es una URL
  assets/                 Imágenes que Astro optimiza (las convierte a WebP)
  styles/global.css       Colores, tipografía y estilos compartidos
public/                   Archivos que se copian tal cual (favicon)
```

### Por qué `pages/` y `views/` están separados

Cada página existe dos veces, una por idioma: `src/pages/sobre-mi.astro` (→ `/sobre-mi/`) y `src/pages/en/about.astro` (→ `/en/about/`). Para no duplicar el diseño, ambos archivos son de 3 líneas y solo llaman al mismo molde con un idioma distinto:

```astro
<About lang="es" />   <!-- en src/pages/sobre-mi.astro -->
<About lang="en" />   <!-- en src/pages/en/about.astro -->
```

### Rutas dinámicas: `[slug].astro`

`src/pages/proyectos/[slug].astro` no es una página, sino una *fábrica* de páginas. Su función `getStaticPaths()` devuelve una lista de proyectos, y Astro genera una página por cada uno, reemplazando `[slug]` por el nombre del archivo (`memoria-llm`).

## 3. Content collections (colecciones de contenido)

**Formal:** una colección es un conjunto de archivos con la misma estructura. En `content.config.ts` cada colección declara un *loader* (de dónde leer: `glob` busca archivos por patrón) y un *schema* de Zod (qué campos debe tener el frontmatter, el bloque entre `---`, y de qué tipo).

**Intuitivo:** el schema es como la validación de un formulario. Si escribes `status: terminada` en vez de `terminado`, o te falta el `title`, el build se detiene y te dice qué archivo y qué campo está mal, en vez de publicar una página rota.

**Ejemplo de error útil:** si pones `date: ayer`, Zod no puede convertirlo a fecha y `npm run build` muestra algo como `proyectos → es/x.md: date: Invalid date`.

## 4. Idiomas (i18n)

- `astro.config.mjs` declara `locales: ['es', 'en']` y `defaultLocale: 'es'`. Con `prefixDefaultLocale: false`, el español vive en la raíz (`/proyectos/`) y el inglés bajo `/en/`.
- `src/i18n/ui.ts` tiene dos cosas:
  - `routes`: el slug de cada página en cada idioma (`proyectos` ↔ `projects`). El botón ES/EN la usa para saltar a la página equivalente.
  - `ui`: los textos cortos. En los componentes se usa `t('nav.projects')`, que devuelve "Proyectos" o "Projects" según el idioma.
- Los proyectos se emparejan por **nombre de archivo**: `es/memoria-llm.md` y `en/memoria-llm.md` son el mismo proyecto.

## 5. Tareas frecuentes

### Agregar un libro o curso

Crea `src/content/lecturas/nombre-del-libro.md`:

```md
---
title: 'Designing Machine Learning Systems'
author: 'Chip Huyen'
kind: libro          # libro | curso
status: terminado    # actual | terminado | pendiente
started: 2026-12-10  # opcional, ordena dentro de cada estado
url: 'https://...'   # opcional
cover: '../../assets/lecturas/nombre-del-libro.jpg'   # opcional
note:
  es: 'Qué me dejó en una o dos frases.'
  en: 'What I took from it in one or two sentences.'
---
```

Para la portada, guarda la imagen en `src/assets/lecturas/`. Una fuente fácil es [Open Library](https://openlibrary.org): busca el libro, abre la portada y descárgala en tamaño grande. Sin `cover`, se dibuja una tarjeta con el título (así se ven los cursos).

Aparece en "Ahora". Si `status: actual`, también aparece en la página de inicio.

### Agregar un proyecto

1. Crea `src/content/proyectos/es/mi-proyecto.md` y `src/content/proyectos/en/mi-proyecto.md` (mismo nombre).
2. Copia el encabezado de un proyecto existente y ajusta los campos.
3. `repo: 'https://github.com/...'` pone el ícono de GitHub a la derecha de la fila. Si el repositorio es privado, usa `privateRepo: true`: el ícono sale gris y sin enlace.
4. `report: '/docs/archivo.pdf'` agrega el ícono PDF (el archivo va en `public/docs/`). Lo usa la memoria.
5. `type: experiencia` manda la entrada a la página **Experiencia** (memoria y práctica). Sin `type`, es un proyecto.
6. `featured: true` lo pone en "Destacados" (con imagen) en la página Proyectos; `home: true` lo muestra en el inicio; `order` define la posición (menor = más arriba).
7. `category: 'LLMs · Fine-tuning'` es la etiqueta azul sobre el título. Si no la pones, se muestra la fecha.
8. `figure:` es la imagen de la fila (276×145). En proyectos es un diagrama (`../../../assets/diagramas/mi-proyecto.svg`): copia uno de los existentes y edítalo, con fondo `#E9EEFC`, grilla `#CDD7F2` y azul `#2345D6`. En experiencia es una foto (`src/assets/experiencia/`), que recibe un velo azul encima.
9. **Páginas de caso:** el texto debajo del encabezado es el caso completo (problema, enfoque, resultados). Por ahora esas páginas están apagadas y las filas llevan a GitHub. Para volver a publicarlas, cambia `CASE_STUDIES_ENABLED` a `true` en `src/lib/content.ts`.
10. Para una imagen grande dentro del caso, ponla en `src/assets/proyectos/` y en el encabezado escribe `cover: '../../../assets/proyectos/archivo.png'` y `coverAlt: 'descripción'`.

### Actualizar la página "Ahora"

Edita `src/content/paginas/es/ahora.md` y `en/ahora.md`, y cambia `updated:` a la fecha de hoy.

### Ver los cambios y publicar

```bash
npm run dev            # mira el resultado en http://localhost:4321
npm run build          # verifica que no haya errores
git add -A && git commit -m "Agrega lectura X" && git push
```

El push dispara GitHub Actions, que compila y publica en 1–2 minutos (pestaña **Actions** del repo).

## 6. Tema claro/oscuro

Los colores están en variables CSS (`--bg`, `--text`, `--accent`…) al inicio de `src/styles/global.css`. El tema oscuro solo redefine esas variables bajo `[data-theme='dark']`. Un script muy corto en `Base.astro` lee la preferencia guardada (o la del sistema) antes de pintar la página, para que no parpadee.

## 7. Dominio propio (más adelante)

1. Compra el dominio (p. ej. en nic.cl).
2. En su DNS, crea registros `A` hacia las IPs de GitHub Pages y un `CNAME` de `www` hacia `wawa1806.github.io`. Las IPs están en la [documentación de GitHub](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Crea `public/CNAME` con una línea: `tudominio.cl`.
4. Cambia `site` en `astro.config.mjs` a `https://tudominio.cl`.
5. En el repo, en Settings → Pages, escribe el dominio y activa *Enforce HTTPS*.

GitHub redirige automáticamente `wawa1806.github.io` al dominio nuevo.

## 8. Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias (solo la primera vez) |
| `npm run dev` | Servidor local en http://localhost:4321 que se recarga al guardar |
| `npm run build` | Genera el sitio final en `dist/` y valida el contenido |
| `npm run preview` | Sirve `dist/` para revisarlo antes de publicar |

Cada `git push` a `main` publica el sitio automáticamente (`.github/workflows/deploy.yml`).

Para entender cómo está armado y cómo agregar proyectos o lecturas, lee [`APRENDE.md`](APRENDE.md).