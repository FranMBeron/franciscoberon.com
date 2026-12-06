import type { Metadata } from "next"
import ArticleCard from "@/components/article-card"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import type { Dictionary } from "@/content/i18n/en"
import { alternatesFor, getDictionary, localePath, toLocale, type Locale } from "@/lib/i18n"
import { siteOpenGraph } from "@/lib/share"
import { getArticlesForListing, groupByYear } from "@/lib/mdx"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLocale((await params).lang)
  const t = getDictionary(lang)
  return {
    title: t.meta.articlesTitle,
    description: t.meta.articlesDescription,
    alternates: alternatesFor(lang, "/articles"),
    openGraph: { ...siteOpenGraph(lang), url: localePath(lang, "/articles") },
  }
}

export default async function ArticlesPage({ params }: Props) {
  const lang = toLocale((await params).lang)
  const t = getDictionary(lang)
  const articles = getArticlesForListing(lang)
  const groups = groupByYear(articles)

  return (
    <>
      <SiteHeader lang={lang} hrefs={{ en: localePath("en", "/articles"), es: localePath("es", "/articles") }} />
      <main className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="pb-10 pt-14 sm:pt-20">
          <h1 className="animate-rise font-display text-[clamp(3.5rem,13vw,7.5rem)] font-light leading-[0.9] tracking-[-0.025em] text-foreground">
            {t.articles.heading}
          </h1>
          <p className="mt-6 animate-rise font-mono text-[0.75rem] uppercase tracking-label text-muted [animation-delay:120ms]">
            {articles.length === 0
              ? t.articles.empty
              : `${articles.length} ${articles.length === 1 ? t.articles.countOne : t.articles.countMany}`}
          </p>
        </div>

        <hr className="border-border" />

        {groups.length === 0 ? (
          <EmptyState t={t} />
        ) : (
          groups.map((group) => (
            <section
              key={group.year}
              aria-labelledby={`year-${group.year}`}
              className="grid gap-y-8 border-b border-border py-12 last:border-b-0 sm:py-16 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-10"
            >
              <h2
                id={`year-${group.year}`}
                className="font-display text-[2.85rem] font-light leading-none tracking-[-0.01em] text-faint lg:sticky lg:top-10 lg:self-start lg:text-[3.9rem]"
              >
                {group.year}
              </h2>
              <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
                {group.articles.map((article) => (
                  <ArticleCard key={`${article.lang}-${article.slug}`} article={article} lang={lang} />
                ))}
              </div>
            </section>
          ))
        )}
      </main>
      <SiteFooter lang={lang} />
    </>
  )
}

function EmptyState({ t }: { t: Dictionary }) {
  return (
    <div className="grid gap-y-6 py-16 sm:py-24 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-10">
      <span aria-hidden className="font-display text-[2.85rem] font-light leading-none tracking-[-0.01em] text-faint/50 lg:text-[3.9rem]">
        {new Date().getFullYear()}
      </span>
      <div className="max-w-md border-l border-accent/50 pl-6">
        <p className="font-display text-[1.75rem] italic leading-tight text-foreground/80">
          {t.articles.emptyTitle}
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          {t.articles.emptyBody}
        </p>
      </div>
    </div>
  )
}
