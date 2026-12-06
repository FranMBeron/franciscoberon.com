# Rediseño: home en pantalla dividida, Articles y Library

Fecha: 2026-12-06
Estado: diseño aprobado en conversación, pendiente de implementación.

Convención: las decisiones marcadas **(usuario)** las tomó Francisco y no se discuten. Las marcadas **(propuesta del asistente)** son criterio del asistente y el usuario puede corregirlas.

## Intención y por qué

Hoy el sitio es una home en client component (`app/page.tsx`): foto de perfil (`public/profile.jpeg`), nombre, tagline, un dropdown de categorías y una lista de posts que se pide a `/api/blogs`. Esa API lee frontmatter MDX de `content/blogs/` (vía `lib/mdx.ts`) o de la API de GitHub cuando `USE_GITHUB_API=true` (vía `lib/github.ts`). Además hay un panel de escritura (`app/admin/*`, `app/login`) con NextAuth y login de GitHub, protegido por `middleware.ts` y `lib/auth.ts`.

El resultado se siente como una plantilla genérica y carga con infraestructura que no se usa: Francisco no va a escribir desde la web. El rediseño busca una home con personalidad (foto grande, nombre, quién es) y dos secciones de contenido claras, Articles y Library, en un sitio más simple y estático.

Referencias: sebs.computer (pantalla dividida, panel izquierdo fijo con el nombre sobre una imagen) y federicocarrone.com/about y /articles (índice lateral con scrollspy y listado agrupado por año).

## Objetivos

- Home en pantalla dividida con identidad visual propia **(usuario)**.
- Página Articles agrupada por año al estilo de federicocarrone.com/articles **(usuario)**.
- Página Library con libros leídos y en lectura **(usuario)**.
- Sitio sin backend propio: sin auth, sin API de escritura **(usuario)**.

## No-objetivos

- Categorías o filtros de artículos (se eliminan por ahora) **(usuario)**.
- Buscador, comentarios, newsletter.
- Toggle de modo claro/oscuro.

## Anti-objetivos

- La home no debe sentirse como una plantilla genérica.
- Ninguna caja de imagen vacía: si no hay portada, la tarjeta es solo texto.
- Nada que requiera escribir o editar contenido desde la web.

## Restricciones

- Se mantiene Next.js 15 App Router, Tailwind (`tailwind.config.js`) y shadcn (`components/ui/*`).
- Sin librerías nuevas para el scrollspy (IntersectionObserver nativo).
- El contenido vive en el repo; publicar es hacer commit.
- La foto de fondo la provee el usuario (retrato vertical ~1500x2000, luminoso: un hombre sentado en una ventana abierta con techos europeos). Se copia y optimiza en `public/` durante la implementación, no ahora.

## Enfoques

**A. Reconstruir dentro de la app Next.js actual (elegido, usuario).** Se reutiliza el proyecto, el deploy, `lib/mdx.ts` y los componentes de shadcn. Se borra lo que sobra y se rehacen la home, Articles y Library. Es el camino con menos riesgo.

**B. Migrar a Astro (descartado, usuario).** Astro encaja bien con sitios de contenido estático, pero implica reescribir todo para llegar a un resultado que Next.js ya puede dar con renderizado estático. Mucho trabajo y ninguna ganancia concreta.

## Diseño

### Home

Pantalla dividida en dos columnas **(usuario)**.

- **Izquierda, fija (no scrollea):** foto de fondo a sangre completa, el nombre en grande, dos líneas descriptivas debajo y dos botones, "Articles" y "Library".
- **Derecha, con scroll:** tres secciones, "Who I Am", "How I Think" y "Find Me", con un índice de secciones sticky que resalta la sección actual mientras se hace scroll.

```
+---------------------------+-------------------------------+
|  [foto a sangre completa] |  Who I Am       |  > Who I Am |
|                           |  texto ...      |    How I... |
|                           |                 |    Find Me  |
|                           |  How I Think    |   (sticky)  |
|  FRANCISCO BERON          |  texto ...      |             |
|  línea descriptiva 1      |                 |             |
|  línea descriptiva 2      |  Find Me        |             |
|  [Articles] [Library]     |  GitHub · X ·   |             |
|  (degradado oscuro)       |  LinkedIn       |             |
+---------------------------+-------------------------------+
     fijo                         scrollea
```

Detalles **(propuesta del asistente)**: imagen con `object-cover` anclada para que la persona y la ventana sigan visibles; degradado oscuro suave en la parte baja del panel izquierdo para que el texto se lea, que se funde con el fondo oscuro de la derecha. Nombre en blanco. Scrollspy con IntersectionObserver sobre cada sección. "Who I Am" y "How I Think" llevan texto de relleno que Francisco reemplaza; "Find Me" usa los enlaces actuales de `components/social-links.tsx` (GitHub, X, LinkedIn).

### Articles

Modelada sobre federicocarrone.com/articles **(usuario)**: título "Articles", una línea con el conteo, un divisor y los posts agrupados por año. El año va grande en la columna izquierda y los posts en una grilla de dos columnas a la derecha. Cada tarjeta: portada opcional, título, extracto, fecha · tiempo de lectura.

```
Articles
12 artículos
-----------------------------------------------
2026   | [portada]          | Título B
       | Título A           | extracto ...
       | extracto ...       | 3 mar · 4 min
       | 12 may · 6 min     |
-----------------------------------------------
2025   | Título C           | ...
```

**(propuesta del asistente):** la portada solo aparece si el frontmatter la define; si no, tarjeta solo texto. El tiempo de lectura se calcula a partir del contenido. `components/blog-card.tsx` se reemplaza o reescribe para este formato.

### Artículo individual

**(propuesta del asistente):** la ruta pasa de `app/blog/[slug]` a `app/articles/[slug]`, con redirect permanente de `/blog/:slug` a `/articles/:slug` en `next.config.mjs`. Se genera estáticamente con `generateStaticParams`. Se mantiene el render MDX con `next-mdx-remote` y la tipografía de `@tailwindcss/typography`, adaptada al tema oscuro.

### Library

Libros leídos y en lectura **(usuario)**. **(propuesta del asistente):** un bloque "Leyendo ahora" arriba y luego los libros leídos agrupados por año con el mismo formato visual que Articles. Cada libro: título, autor y una nota corta o enlace opcional.

```
Library
Leyendo ahora
  Título — Autor
-----------------------------------------------
2026   | Título — Autor     | Título — Autor
       | nota breve         |
-----------------------------------------------
2025   | ...
```

### Estilo visual

**(propuesta del asistente):** fondo oscuro como en ambas referencias, una serif elegante para títulos y cuerpo (en la línea de Fede), sin fuentes pixeladas. Se reemplaza Inter en `app/layout.tsx` usando `next/font`. Se quita el `bg-white` hardcodeado y se definen los colores como variables en `app/globals.css`, que pasan a ser las únicas en uso (hoy hay variables de dark mode definidas pero sin usar).

### Mobile

**(propuesta del asistente):** el panel izquierdo se convierte en una portada arriba, de menor altura, y las secciones van debajo. El índice de secciones se oculta o pasa a ser una barra superior en pantallas chicas. La grilla de Articles y Library pasa a una columna, con el año encima del grupo.

### Lo que se elimina

- Escritura desde la web **(usuario)**: `app/admin/` (page, create, edit/[slug]), `app/login/`, `app/api/auth/*`, `app/api/blogs/*`, `middleware.ts`, `lib/auth.ts`, `components/session-provider.tsx` y las funciones de escritura de `lib/mdx.ts` (p. ej. `CreatePostData`).
- Categorías **(usuario)**: dropdown de la home y campo `category` en la interfaz de posts.
- **(propuesta del asistente):** `lib/github.ts` y la variable `USE_GITHUB_API`; dependencias sin uso (`next-auth`, `jose`, `next-themes` si queda sin uso, `remark`/`remark-html` si no se usan); `styles/globals.css` (duplicado de `app/globals.css`); `components/mode-toggle.tsx` y `components/theme-provider.tsx`; `public/banner-image.png` y otros placeholders si no se referencian; componentes de `components/ui/*` que queden sin uso pueden quedarse o limpiarse.

## Contenido y datos

- **Artículos (propuesta del asistente):** archivos `.mdx` locales en el repo, leídos en build por `lib/mdx.ts`. Frontmatter: `title`, `date`, `excerpt`, `cover` opcional. Nota: hoy `content/blogs/` no existe en el repo (los posts venían de GitHub), así que el implementador decide entre `content/articles/` o `content/blogs/` y debe migrar los posts existentes.
- **Library (propuesta del asistente):** archivo tipado en el repo, por ejemplo `content/library.ts` (o JSON), con `title`, `author`, `status` (`reading` | `read`), `year` o fecha de fin, `note` y `url` opcionales.
- **Foto:** copiada y optimizada en `public/` (por ejemplo WebP y tamaños adecuados para `next/image`).

## Lo que queda a criterio del implementador

- Nombre de la carpeta de artículos (`content/articles/` o mantener `content/blogs/`).
- `output: 'export'` o simplemente renderizado estático por defecto, una vez eliminados auth y API.
- Fuente serif concreta y tamaños exactos.
- Comportamiento del índice en mobile: oculto o barra superior.
- Fórmula del tiempo de lectura (p. ej. ~200-230 palabras por minuto).
- Qué componentes de `components/ui/*` borrar.
- El punto exacto de anclaje de la foto en desktop y mobile.
