import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { ArticleMetaLine } from "@/components/article-card"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import { alternatesFor, getDictionary, localePath, otherLocale, toLocale, type Locale } from "@/lib/i18n"
import { getAllArticles, getArticleBySlug, getArticleLocales, getArticleWithHtml } from "@/lib/mdx"
import { shareImage, siteOpenGraph } from "@/lib/share"

type Props = { params: Promise<{ lang: string; slug: string }> }

// Only the articles that exist at build time; anything else is a 404.
export const dynamicParams = false

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return getAllArticles(toLocale(params.lang)).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, slug } = await params
  const lang = toLocale(rawLang)
  const article = getArticleBySlug(lang, slug)
  if (!article) return { title: getDictionary(lang).meta.articleNotFound }

  return {
    title: article.title,
    description: article.excerpt || undefined,
    alternates: alternatesFor(lang, `/articles/${slug}`, getArticleLocales(slug)),
    openGraph: {
      ...siteOpenGraph(lang),
      url: localePath(lang, `/articles/${slug}`),
      type: "article",
      title: article.title,
      description: article.excerpt || undefined,
      publishedTime: article.date,
      images: article.cover ? [{ url: article.cover }] : [shareImage],
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { lang: rawLang, slug } = await params
  const lang = toLocale(rawLang)
  const article = await getArticleWithHtml(lang, slug)
  if (!article) notFound()

  const t = getDictionary(lang)
  const other = otherLocale(lang)
  // The selector goes to the translation when there is one, else to the other-language list.
  const otherHref = getArticleLocales(slug).includes(other)
    ? localePath(other, `/articles/${slug}`)
    : localePath(other, "/articles")
  const hrefs = { [lang]: localePath(lang, `/articles/${slug}`), [other]: otherHref } as Record<Locale, string>

  return (
    <>
      <SiteHeader lang={lang} hrefs={hrefs} />
      <main className="mx-auto max-w-5xl px-6 sm:px-10">
        <article className="mx-auto max-w-[42rem] pt-12 sm:pt-20">
          <Link
            href={localePath(lang, "/articles")}
            className="label group inline-flex items-center gap-2 text-faint transition-colors hover:text-muted"
          >
            <ArrowLeft aria-hidden className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            {t.articles.allArticles}
          </Link>

          <header className="mt-10 border-b border-border pb-10">
            <h1 className="animate-rise font-display text-[clamp(2.4rem,7vw,3.9rem)] font-light leading-[1.04] tracking-[-0.015em] text-foreground">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="mt-6 animate-rise text-[1.25rem] italic leading-relaxed text-muted [animation-delay:100ms]">
                {article.excerpt}
              </p>
            )}
            <div className="mt-8">
              <ArticleMetaLine article={article} lang={lang} />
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
      <SiteFooter lang={lang} />
    </>
  )
}
