/** UI strings for the English site. Keep keys in sync with es.ts. */
const en = {
  htmlLang: "en",
  ogLocale: "en_US",
  dateLocale: "en-US",
  languageName: "English",
  meta: {
    siteDescription: "Francisco Beron. Engineering and Polymath. Thinking about thinking.",
    ogDescription: "Engineering and Polymath. Thinking about thinking.",
    articlesTitle: "Articles",
    articlesDescription: "Essays and notes by Francisco Beron.",
    articleNotFound: "Article not found",
    notFoundTitle: "Page not found",
  },
  cover: {
    portraitAlt: "Francisco Beron sitting in an open window above the rooftops",
    line1: "Engineering and Polymath.",
    line2: "Thinking about thinking.",
    articles: "Articles",
  },
  sections: {
    whoIAm: { label: "Who I Am", title: "Who", emphasis: "I Am" },
    howIThink: { label: "How I Think", title: "How", emphasis: "I Think" },
    findMe: { label: "Find Me", title: "Find", emphasis: "Me" },
  },
  index: { heading: "On this page", ariaLabel: "Sections" },
  placeholder: { tag: "Placeholder", title: "Placeholder copy: replace in content/home.ts" },
  findMe: {
    before: "The quickest ways to reach me, or to see what I am working on. Longer thoughts end up in ",
    link: "Articles",
    after: ".",
  },
  footer: { backToTop: "Back to top ↑", home: "Home" },
  nav: { ariaLabel: "Main", articles: "Articles", language: "Language" },
  articles: {
    heading: "Articles",
    empty: "No articles yet.",
    countOne: "article",
    countMany: "articles",
    emptyTitle: "The first pages are still being written.",
    emptyBody: "Essays and notes will appear here, grouped by year, as soon as they are ready.",
    minRead: "min read",
    allArticles: "All articles",
    onlyIn: "Only in Spanish",
  },
  notFound: {
    title: "Nothing",
    emphasis: "here.",
    body: "The page you are looking for does not exist or has moved.",
    home: "Home",
    articles: "Articles",
  },
}

export type Dictionary = typeof en
export default en
