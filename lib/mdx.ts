import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"
import { locales, otherLocale, type Locale } from "@/lib/i18n"

/**
 * Articles live in `content/articles/<lang>/*.md(x)` and are read at build time.
 * The same filename in `en/` and `es/` means the two files are translations.
 * Frontmatter: `title`, `date` (YYYY-MM-DD), `excerpt`, optional `cover`
 * (a path under /public, e.g. "/articles/my-cover.jpg", or an absolute URL).
 * `.mdx` files are rendered as plain markdown.
 */
const ARTICLES_ROOT = path.join(process.cwd(), "content/articles")
const EXTENSIONS = [".md", ".mdx"]
const WORDS_PER_MINUTE = 220

export interface ArticleMeta {
  slug: string
  /** Language the article is written in. */
  lang: Locale
  title: string
  excerpt: string
  /** ISO date string (YYYY-MM-DD) */
  date: string
  cover?: string
  readingMinutes: number
}

export interface Article extends ArticleMeta {
  content: string
}

function articlesDir(lang: Locale): string {
  return path.join(ARTICLES_ROOT, lang)
}

function articleFiles(lang: Locale): string[] {
  const dir = articlesDir(lang)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((file) => EXTENSIONS.includes(path.extname(file)) && !file.startsWith("."))
}

function normalizeDate(value: unknown): string {
  // gray-matter turns unquoted YAML dates into Date objects.
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = new Date(value)
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10)
  }
  return "1970-01-01"
}

function readingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE))
}

const slugOf = (file: string) => file.slice(0, -path.extname(file).length)

function parseFile(lang: Locale, file: string): Article {
  const slug = slugOf(file)
  const raw = fs.readFileSync(path.join(articlesDir(lang), file), "utf-8")
  const { data, content } = matter(raw)

  return {
    slug,
    lang,
    title: typeof data.title === "string" && data.title ? data.title : slug,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    date: normalizeDate(data.date),
    cover: typeof data.cover === "string" && data.cover ? data.cover : undefined,
    readingMinutes: readingMinutes(content),
    content,
  }
}

/** Articles written in `lang`, newest first. */
export function getAllArticles(lang: Locale): ArticleMeta[] {
  return articleFiles(lang)
    .map((file) => {
      const { content, ...meta } = parseFile(lang, file)
      return meta
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

/**
 * What the `lang` listing shows: its own articles plus those that only exist
 * in the other language (their `lang` differs, so the UI can tag them).
 */
export function getArticlesForListing(lang: Locale): ArticleMeta[] {
  const own = getAllArticles(lang)
  const ownSlugs = new Set(own.map((a) => a.slug))
  const onlyOther = getAllArticles(otherLocale(lang)).filter((a) => !ownSlugs.has(a.slug))
  return [...own, ...onlyOther].sort((a, b) => b.date.localeCompare(a.date))
}

/** Languages in which `slug` exists. */
export function getArticleLocales(slug: string): Locale[] {
  return locales.filter((lang) => articleFiles(lang).some((f) => slugOf(f) === slug))
}

export function getArticleBySlug(lang: Locale, slug: string): Article | null {
  const file = articleFiles(lang).find((f) => slugOf(f) === slug)
  return file ? parseFile(lang, file) : null
}

export async function getArticleWithHtml(lang: Locale, slug: string) {
  const article = getArticleBySlug(lang, slug)
  if (!article) return null

  const processed = await remark().use(html).process(article.content)
  return { ...article, contentHtml: processed.toString() }
}

/** Groups articles (already sorted newest first) by year, newest year first. */
export function groupByYear(articles: ArticleMeta[]): { year: string; articles: ArticleMeta[] }[] {
  const groups = new Map<string, ArticleMeta[]>()
  for (const article of articles) {
    const year = article.date.slice(0, 4)
    groups.set(year, [...(groups.get(year) ?? []), article])
  }
  return Array.from(groups, ([year, items]) => ({ year, articles: items }))
}
