# i18n: inglés y español

Fecha: 2026-12-06
Estado: diseño aprobado por el usuario; implementado en `redesign-split-layout`.

## Rutas

- Inglés sin prefijo: `/`, `/articles`, `/articles/[slug]`. Español bajo `/es`, `/es/articles`, `/es/articles/[slug]`.
- Implementación con un segmento `app/[lang]` (que pasa a ser el root layout, así `<html lang>` sale de los params) y un `middleware.ts` que reescribe internamente las rutas sin prefijo a `/en/...` y redirige `/en/...` explícito a la versión sin prefijo para no duplicar URLs.
- `generateStaticParams` para `en` y `es`: las páginas siguen siendo estáticas.
- Se mantienen los redirects `/blog` → `/articles` y se agrega `/es/blog` → `/es/articles`.

## Selector de idioma

- Sin librerías nuevas y sin redirección automática por idioma del navegador.
- Selector EN/ES: en la home, en el panel izquierdo debajo del botón Articles; en páginas internas, en el header.
- Lleva a la misma página en el otro idioma. En un artículo, a su traducción; si no existe, al listado de artículos del otro idioma.
- La elección se guarda en una cookie solo como preferencia; nunca se usa para redirigir.

## Diccionarios

- Un archivo por idioma (`content/i18n/en.ts`, `content/i18n/es.ts`) con todos los textos de la interfaz: nombres de secciones (Who I Am / Quién soy, How I Think / Cómo pienso, Find Me / Dónde encontrarme), "On this page" / "En esta página", botones, conteo, "min read" / "min de lectura", estado vacío, etiquetas "Only in Spanish" / "Solo en inglés", 404 y descripciones de metadata.
- Fechas por locale: en-US "Dec 6, 2026"; es-AR "6 dic 2026".
- Líneas del panel izquierdo: EN "Engineering and Polymath." / "Thinking about thinking."; ES (confirmada por el usuario) "Ingeniería y polímata." / "Pensando sobre pensar."

## Artículos

- `content/articles/en/<slug>.md` y `content/articles/es/<slug>.md`; el mismo nombre de archivo indica que son traducciones. El loader recibe `lang`.
- Si un artículo existe solo en el otro idioma, igual aparece en el listado con la etiqueta correspondiente y enlaza a la versión existente.
- `.gitkeep` en ambas carpetas; sin posts de ejemplo.

## SEO

- `<html lang>` correcto por idioma, `alternates` con hreflang (`en`, `es`, `x-default` → en) y canonical. `metadataBase` https://franciscoberon.com.

## Contenido de la home

- Who I Am: texto final del usuario en ambos idiomas (`isPlaceholder: false`).
- How I Think: sigue como placeholder en ambos idiomas, con la etiqueta.
