import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { ArticleMetaLine } from "@/components/article-card"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import { getAllArticles, getArticleBySlug, getArticleWithHtml } from "@/lib/mdx"

type Props = { params: Promise<{ slug: string }> }

// Only the articles that exist at build time; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getAllArticles().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return { title: "Article not found" }

  return {
    title: article.title,
    description: article.excerpt || undefined,
    alternates: { canonical: `/articles/${slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt || undefined,
      publishedTime: article.date,
      images: article.cover ? [{ url: article.cover }] : undefined,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticleWithHtml(slug)
  if (!article) notFound()

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 sm:px-10">
        <article className="mx-auto max-w-[42rem] pt-12 sm:pt-20">
          <Link
            href="/articles"
            className="label group inline-flex items-center gap-2 text-faint transition-colors hover:text-muted"
          >
            <ArrowLeft aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            All articles
          </Link>

          <header className="mt-10 border-b border-border pb-10">
            <h1 className="animate-rise font-display text-[clamp(2.75rem,8vw,4.5rem)] leading-[0.98] tracking-[-0.01em] text-foreground">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="mt-6 animate-rise text-[1.25rem] italic leading-relaxed text-muted [animation-delay:100ms]">
                {article.excerpt}
              </p>
            )}
            <div className="mt-8">
              <ArticleMetaLine article={article} />
            </div>
          </header>

          {article.cover && (
            <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-surface">
              {article.cover.startsWith("/") ? (
                <Image src={article.cover} alt="" fill priority sizes="(min-width: 768px) 672px, 100vw" className="object-cover" />
              ) : (
                <img src={article.cover} alt="" className="h-full w-full object-cover" />
              )}
            </div>
          )}

          <div
            className="article-body prose prose-lg mt-12 max-w-none font-serif prose-p:leading-[1.75]"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
