import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { remark } from "remark"
import html from "remark-html"

/**
 * Articles live in `content/articles/*.md(x)` and are read at build time.
 * Frontmatter: `title`, `date` (YYYY-MM-DD), `excerpt`, optional `cover`
 * (a path under /public, e.g. "/articles/my-cover.jpg", or an absolute URL).
 * `.mdx` files are rendered as plain markdown.
 */
const ARTICLES_PATH = path.join(process.cwd(), "content/articles")
const EXTENSIONS = [".md", ".mdx"]
const WORDS_PER_MINUTE = 220

export interface ArticleMeta {
  slug: string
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

function articleFiles(): string[] {
  if (!fs.existsSync(ARTICLES_PATH)) return []
  return fs
    .readdirSync(ARTICLES_PATH)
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

function parseFile(file: string): Article {
  const slug = file.slice(0, -path.extname(file).length)
  const raw = fs.readFileSync(path.join(ARTICLES_PATH, file), "utf-8")
  const { data, content } = matter(raw)

  return {
    slug,
    title: typeof data.title === "string" && data.title ? data.title : slug,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    date: normalizeDate(data.date),
    cover: typeof data.cover === "string" && data.cover ? data.cover : undefined,
    readingMinutes: readingMinutes(content),
    content,
  }
}

export function getAllArticles(): ArticleMeta[] {
  return articleFiles()
    .map((file) => {
      const { content, ...meta } = parseFile(file)
      return meta
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getArticleBySlug(slug: string): Article | null {
  const file = articleFiles().find((f) => f.slice(0, -path.extname(f).length) === slug)
  return file ? parseFile(file) : null
}

export async function getArticleWithHtml(slug: string) {
  const article = getArticleBySlug(slug)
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

/** "Dec 6, 2026" — formatted in UTC so build machines don't shift the day. */
export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}
