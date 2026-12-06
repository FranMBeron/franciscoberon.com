import Image from "next/image"
import Link from "next/link"
import { formatDate, getDictionary, localePath, type Locale } from "@/lib/i18n"
import type { ArticleMeta } from "@/lib/mdx"

export function ArticleMetaLine({
  article,
  lang,
}: {
  article: Pick<ArticleMeta, "date" | "readingMinutes">
  lang: Locale
}) {
  const t = getDictionary(lang)
  return (
    <p className="font-mono text-[0.72rem] tracking-wide text-faint">
      <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
      <span aria-hidden className="mx-2 text-accent/70">·</span>
      {article.readingMinutes} {t.articles.minRead}
    </p>
  )
}

/**
 * Card in the `lang` listing. Articles written in the other language link to
 * that version and carry an "Only in ..." tag.
 */
export default function ArticleCard({ article, lang }: { article: ArticleMeta; lang: Locale }) {
  const t = getDictionary(lang)
  const foreign = article.lang !== lang
  return (
    <article className="group relative">
      {article.cover && (
        <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-surface">
          {article.cover.startsWith("/") ? (
            <Image
              src={article.cover}
              alt=""
              fill
              sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            // Remote covers are shown as-is (no remotePatterns configured for next/image).
            <img
              src={article.cover}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>
      )}
      {foreign && (
        <p className="label mb-3 inline-block border border-accent/40 px-2 py-0.5 text-[0.6rem] text-accent">
          {t.articles.onlyIn}
        </p>
      )}
      <h3 lang={foreign ? article.lang : undefined} className="font-display text-[1.6rem] leading-[1.15] text-foreground">
        <Link
          href={localePath(article.lang, `/articles/${article.slug}`)}
          hrefLang={foreign ? article.lang : undefined}
          className="bg-[length:0%_1px] bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 after:absolute after:inset-0 group-hover:bg-[length:100%_1px]"
        >
          {article.title}
        </Link>
      </h3>
      {article.excerpt && (
        <p lang={foreign ? article.lang : undefined} className="mt-3 text-[1.05rem] leading-[1.6] text-foreground/65">
          {article.excerpt}
        </p>
      )}
      <div className="mt-4">
        <ArticleMetaLine article={article} lang={lang} />
      </div>
    </article>
  )
}
