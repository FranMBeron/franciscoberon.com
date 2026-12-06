import type { Dictionary } from "./en"

/** Textos de la interfaz del sitio en español. Mantener las claves en sync con en.ts. */
const es: Dictionary = {
  htmlLang: "es",
  ogLocale: "es_AR",
  dateLocale: "es-AR",
  languageName: "Español",
  meta: {
    siteDescription: "Francisco Beron. Ingeniería y polímata. Pensando sobre pensar.",
    ogDescription: "Ingeniería y polímata. Pensando sobre pensar.",
    articlesTitle: "Artículos",
    articlesDescription: "Ensayos y notas de Francisco Beron.",
    articleNotFound: "Artículo no encontrado",
    notFoundTitle: "Página no encontrada",
  },
  cover: {
    portraitAlt: "Francisco Beron sentado en una ventana abierta sobre los techos",
    line1: "Ingeniería y polímata.",
    line2: "Pensando sobre pensar.",
    articles: "Artículos",
  },
  sections: {
    whoIAm: { label: "Quién soy", title: "Quién", emphasis: "soy" },
    howIThink: { label: "Cómo pienso", title: "Cómo", emphasis: "pienso" },
    findMe: { label: "Dónde encontrarme", title: "Dónde", emphasis: "encontrarme" },
  },
  index: { heading: "En esta página", ariaLabel: "Secciones" },
  placeholder: { tag: "Borrador", title: "Texto provisorio: reemplazar en content/home.ts" },
  findMe: {
    before: "Las formas más rápidas de contactarme o de ver en qué estoy trabajando. Las ideas más largas terminan en ",
    link: "Artículos",
    after: ".",
  },
  footer: { backToTop: "Volver arriba ↑", home: "Inicio" },
  nav: { ariaLabel: "Principal", articles: "Artículos", language: "Idioma" },
  articles: {
    heading: "Artículos",
    empty: "Todavía no hay artículos.",
    countOne: "artículo",
    countMany: "artículos",
    emptyTitle: "Las primeras páginas todavía se están escribiendo.",
    emptyBody: "Los ensayos y notas van a aparecer acá, agrupados por año, apenas estén listos.",
    minRead: "min de lectura",
    allArticles: "Todos los artículos",
    onlyIn: "Solo en inglés",
  },
  notFound: {
    title: "Nada",
    emphasis: "por acá.",
    body: "La página que buscás no existe o se movió.",
    home: "Inicio",
    articles: "Artículos",
  },
}

export default es
