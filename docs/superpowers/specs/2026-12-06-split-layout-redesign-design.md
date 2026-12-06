# Rediseño: home en pantalla dividida y Articles

Fecha: 2026-12-06
Estado: diseño aprobado en conversación y actualizado con las respuestas del usuario tras la revisión; pendiente de implementación.

Convención: las decisiones marcadas **(usuario)** las tomó Francisco y no se discuten. Las marcadas **(propuesta del asistente)** son criterio del asistente y el usuario puede corregirlas.

## Intención y por qué

Hoy el sitio es una home en client component (`app/page.tsx`): foto de perfil (`public/profile.jpeg`), nombre, tagline, un dropdown de categorías y una lista de posts que se pide a `/api/blogs`. Esa API lee frontmatter MDX de `content/blogs/` (vía `lib/mdx.ts`) o de la API de GitHub cuando `USE_GITHUB_API=true` (vía `lib/github.ts`). Además hay un panel de escritura (`app/admin/*`, `app/login`) con NextAuth y login de GitHub, protegido por `middleware.ts` y `lib/auth.ts`.

El resultado se siente como una plantilla genérica y carga con infraestructura que no se usa: Francisco no va a escribir desde la web. El rediseño busca una home con personalidad (foto grande, nombre, quién es) y una sección de contenido clara, Articles, en un sitio más simple y estático. Library queda para más adelante (ver "Futuro").

Referencias: sebs.computer (pantalla dividida, panel izquierdo fijo con el nombre sobre una imagen) y federicocarrone.com/about y /articles (índice lateral con scrollspy y listado agrupado por año).

## Decisiones tomadas tras la revisión

- Idioma de la interfaz: inglés. Todo el texto de UI, fechas en formato en-US (p. ej. "Dec 6, 2026"), "8 min read" y `<html lang="en">` **(usuario)**.
- Las dos líneas bajo el nombre son definitivas: "Engineering and Polymath." y "Thinking about thinking." **(usuario)**.
- Library queda fuera de alcance por ahora; Francisco armará la lista más adelante **(usuario)**. El panel izquierdo muestra solo el botón "Articles"; el botón de Library se agrega cuando exista la página **(propuesta del asistente)**.
- Hosting: Vercel **(usuario)**. Sin `output: 'export'`, redirect de Next para `/blog/:slug` a `/articles/:slug`, y se quita `images.unoptimized` para que `next/image` optimice la foto **(propuesta del asistente)**.
- Los posts viven en este repo como archivos locales y hoy no hay ninguno **(usuario)**. Se borran `lib/github.ts` y el camino de la API de GitHub. Articles necesita un buen estado vacío y el build debe pasar con cero posts. No se publica ningún post de ejemplo **(propuesta del asistente)**.
- Se mantiene el pipeline de markdown actual (remark + remark-html) en lugar de `next-mdx-remote`, que se elimina si queda sin uso **(propuesta del asistente)**.
- Las páginas internas usan una sola columna, sin foto, con un header simple **(propuesta del asistente)**.
- `ignoreBuildErrors`: el implementador intenta desactivarlo y arreglar los errores de tipos si son pocos; si no, lo deja y lo anota **(propuesta del asistente)**.

## Objetivos

- Home en pantalla dividida con identidad visual propia **(usuario)**.
- Página Articles agrupada por año al estilo de federicocarrone.com/articles **(usuario)**.
- Sitio sin backend propio: sin auth, sin API de escritura **(usuario)**.
- Interfaz en inglés **(usuario)**.

## No-objetivos

- Library (pasa a "Futuro") **(usuario)**.
- Categorías o filtros de artículos (se eliminan por ahora) **(usuario)**.
- Buscador, comentarios, newsletter.
- Toggle de modo claro/oscuro.

## Anti-objetivos

- La home no debe sentirse como una plantilla genérica.
- Ninguna caja de imagen vacía: si no hay portada, la tarjeta es solo texto.
- Nada que requiera escribir o editar contenido desde la web.

## Restricciones

- Se mantiene Next.js 15 App Router, Tailwind (`tailwind.config.js`) y shadcn (`components/ui/*`).
- Deploy en Vercel **(usuario)**.
- Sin librerías nuevas para el scrollspy (IntersectionObserver nativo).
- El contenido vive en el repo; publicar es hacer commit **(usuario)**.
- El build debe funcionar con cero artículos **(usuario)**.
- La foto de fondo la provee el usuario (retrato vertical ~1500x2000, luminoso: un hombre sentado en una ventana abierta con techos europeos). Se copia en `public/` durante la implementación y la optimiza `next/image`.

## Enfoques

**A. Reconstruir dentro de la app Next.js actual (elegido, usuario).** Se reutiliza el proyecto, el deploy en Vercel, `lib/mdx.ts` y los componentes de shadcn. Se borra lo que sobra y se rehacen la home y Articles. Es el camino con menos riesgo.

**B. Migrar a Astro (descartado, usuario).** Astro encaja bien con sitios de contenido estático, pero implica reescribir todo para llegar a un resultado que Next.js ya puede dar con renderizado estático. Mucho trabajo y ninguna ganancia concreta.

## Diseño

### Home

Pantalla dividida en dos columnas **(usuario)**.

- **Izquierda, fija (no scrollea):** foto de fondo a sangre completa, el nombre en grande, dos líneas debajo ("Engineering and Polymath." y "Thinking about thinking.", texto final, **usuario**) y un botón "Articles" **(propuesta del asistente)**. Cuando exista Library se suma su botón al lado.
- **Derecha, con scroll:** tres secciones, "Who I Am", "How I Think" y "Find Me", con un índice de secciones sticky que resalta la sección actual mientras se hace scroll.

```
+-----------------------------+-------------------------------+
|  [foto a sangre completa]   |  Who I Am       |  > Who I Am |
|                             |  texto ...      |    How I... |
|                             |                 |    Find Me  |
|                             |  How I Think    |   (sticky)  |
|  FRANCISCO BERON            |  texto ...      |             |
|  Engineering and Polymath.  |                 |             |
|  Thinking about thinking.   |  Find Me        |             |
|  [Articles]                 |  GitHub · X ·   |             |
|  (degradado oscuro)         |  LinkedIn       |             |
+-----------------------------+-------------------------------+
     fijo                           scrollea
```

Detalles **(propuesta del asistente)**: imagen con `object-cover` anclada para que la persona y la ventana sigan visibles; degradado oscuro suave en la parte baja del panel izquierdo para que el texto se lea, que se funde con el fondo oscuro de la derecha. Nombre en blanco. Scrollspy con IntersectionObserver sobre cada sección. "Who I Am" y "How I Think" llevan texto de relleno que Francisco reemplaza; "Find Me" usa los enlaces actuales de `components/social-links.tsx` (GitHub, X, LinkedIn).

### Páginas internas

**(propuesta del asistente):** la lista de Articles y el artículo individual usan una sola columna, sin foto, con un header simple: el nombre enlazando a la home y un enlace "Articles". Mismo estilo oscuro y tipografía que la home.

### Articles

Modelada sobre federicocarrone.com/articles **(usuario)**: título "Articles", una línea con el conteo, un divisor y los posts agrupados por año. El año va grande en la columna izquierda y los posts en una grilla de dos columnas a la derecha. Cada tarjeta: portada opcional, título, extracto, fecha · tiempo de lectura (en inglés, p. ej. "Dec 6, 2026 · 8 min read").

```
Articles
12 articles
-----------------------------------------------
2026   | [cover]            | Title B
       | Title A            | excerpt ...
       | excerpt ...        | Mar 3, 2026 · 4 min read
       | May 12, 2026 · 6 min read
-----------------------------------------------
2025   | Title C            | ...
```

**Estado vacío (usuario):** hoy no hay posts, así que la página debe verse bien sin ninguno. **(propuesta del asistente):** el título "Articles" y, en lugar de la grilla, una línea "No articles yet." con el mismo estilo que la línea de conteo.

**(propuesta del asistente):** la portada solo aparece si el frontmatter la define; si no, tarjeta solo texto. El tiempo de lectura se calcula a partir del contenido. `components/blog-card.tsx` se reemplaza o reescribe para este formato.

### Artículo individual

**(propuesta del asistente):** la ruta pasa de `app/blog/[slug]` a `app/articles/[slug]`, con redirect permanente de `/blog/:slug` a `/articles/:slug` en `next.config.mjs` (redirects de Next, posible porque el hosting es Vercel). Se genera estáticamente con `generateStaticParams`, que debe tolerar una lista vacía. Se mantiene el render actual con remark + remark-html y la tipografía de `@tailwindcss/typography`, adaptada al tema oscuro. Los archivos pueden ser `.md` o `.mdx`, pero se renderizan como markdown.

### Estilo visual

**(propuesta del asistente):** fondo oscuro como en ambas referencias, una serif elegante para títulos y cuerpo (en la línea de Fede), sin fuentes pixeladas. Se reemplaza Inter en `app/layout.tsx` usando `next/font`. Se quita el `bg-white` hardcodeado y se definen los colores como variables en `app/globals.css`, que pasan a ser las únicas en uso (hoy hay variables de dark mode definidas pero sin usar). En `app/layout.tsx`: `<html lang="en">` **(usuario)** y una metadata `description` sensata, que puede reutilizar las dos líneas del panel izquierdo.

### Mobile

**(propuesta del asistente):** el panel izquierdo se convierte en una portada arriba, de menor altura, y las secciones van debajo. El índice de secciones se oculta o pasa a ser una barra superior en pantallas chicas. La grilla de Articles pasa a una columna, con el año encima del grupo.

### Lo que se elimina

- Escritura desde la web **(usuario)**: `app/admin/` (page, create, edit/[slug]), `app/login/`, `app/api/auth/*`, `app/api/blogs/*`, `middleware.ts`, `lib/auth.ts`, `components/session-provider.tsx` y las funciones de escritura de `lib/mdx.ts` (p. ej. `CreatePostData`).
- Categorías **(usuario)**: dropdown de la home y campo `category` en la interfaz de posts.
- API de GitHub **(usuario)**: `lib/github.ts`, la variable `USE_GITHUB_API` y todo el camino que lee posts desde GitHub.
- **(propuesta del asistente):** dependencias sin uso (`next-auth`, `jose`, `next-mdx-remote`, `next-themes` si queda sin uso); `images.unoptimized` en `next.config.mjs`; `styles/globals.css` (duplicado de `app/globals.css`); `components/mode-toggle.tsx` y `components/theme-provider.tsx`; `public/banner-image.png` y otros placeholders si no se referencian; componentes de `components/ui/*` que queden sin uso pueden quedarse o limpiarse.

## Contenido y datos

- **Artículos (usuario):** archivos locales en el repo, leídos en build por `lib/mdx.ts`. Hoy no hay ninguno. **(propuesta del asistente):** carpeta `content/articles/`, creada vacía con un `.gitkeep`. Archivos `.md` o `.mdx` con frontmatter `title`, `date`, `excerpt` y `cover` opcional. El implementador puede usar un post de ejemplo localmente para desarrollar, pero no lo commitea.
- **Foto:** copiada en `public/` y servida con `next/image`, que la optimiza en Vercel.

## Pasos manuales para el usuario

- En Vercel, borrar las variables de entorno de auth y GitHub que ya no se usan (p. ej. `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GITHUB_ID`, `GITHUB_SECRET`, `GITHUB_TOKEN`, `USE_GITHUB_API` y similares).
- Revocar o borrar la OAuth App de GitHub usada para el login, si ya no tiene otro uso.
- Reemplazar el texto de relleno de "Who I Am" y "How I Think".

## Lo que queda a criterio del implementador

- Fuente serif concreta y tamaños exactos.
- Comportamiento del índice en mobile: oculto o barra superior.
- Fórmula del tiempo de lectura (p. ej. ~200-230 palabras por minuto).
- Qué componentes de `components/ui/*` borrar.
- El punto exacto de anclaje de la foto en desktop y mobile.
- Desactivar `ignoreBuildErrors` si los errores de tipos son pocos; si no, dejarlo y anotarlo.

## Futuro

- **Library:** página con libros leídos y en lectura. Francisco armará la lista más adelante. Idea inicial **(propuesta del asistente)**: un bloque "Reading now" arriba y los libros leídos agrupados por año con el mismo formato visual que Articles; datos en un archivo tipado del repo (p. ej. `content/library.ts`) con `title`, `author`, `status` (`reading` | `read`), año o fecha de fin, y `note` y `url` opcionales. Cuando exista, se agrega el botón "Library" junto a "Articles" en el panel izquierdo y el enlace en el header de las páginas internas.
