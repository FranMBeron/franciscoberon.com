import type { Metadata } from "next"
import ArticleCard from "@/components/article-card"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import { getAllArticles, groupByYear } from "@/lib/mdx"

export const metadata: Metadata = {
  title: "Articles",
  description: "Essays and notes by Francisco Beron.",
  alternates: { canonical: "/articles" },
}

export default function ArticlesPage() {
  const articles = getAllArticles()
  const groups = groupByYear(articles)

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="pb-10 pt-14 sm:pt-20">
          <h1 className="animate-rise font-display text-[clamp(4rem,14vw,8.5rem)] leading-[0.85] tracking-[-0.02em] text-foreground">
            Articles
          </h1>
          <p className="mt-6 animate-rise font-mono text-[0.75rem] uppercase tracking-label text-muted [animation-delay:120ms]">
            {articles.length === 0
              ? "No articles yet."
              : `${articles.length} ${articles.length === 1 ? "article" : "articles"}`}
          </p>
        </div>

        <hr className="border-border" />

        {groups.length === 0 ? (
          <EmptyState />
        ) : (
          groups.map((group) => (
            <section
              key={group.year}
              aria-labelledby={`year-${group.year}`}
              className="grid gap-y-8 border-b border-border py-12 last:border-b-0 sm:py-16 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-10"
            >
              <h2
                id={`year-${group.year}`}
                className="font-display text-[3.25rem] leading-none text-faint lg:sticky lg:top-10 lg:self-start lg:text-[4.5rem]"
              >
                {group.year}
              </h2>
              <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
                {group.articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
          ))
        )}
      </main>
      <SiteFooter />
    </>
  )
}

function EmptyState() {
  return (
    <div className="grid gap-y-6 py-16 sm:py-24 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-x-10">
      <span aria-hidden className="font-display text-[3.25rem] leading-none text-faint/50 lg:text-[4.5rem]">
        {new Date().getFullYear()}
      </span>
      <div className="max-w-md border-l border-accent/50 pl-6">
        <p className="font-display text-[2rem] italic leading-tight text-foreground/80">
          The first pages are still being written.
        </p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          Essays and notes will appear here, grouped by year, as soon as they are ready.
        </p>
      </div>
    </div>
  )
}
