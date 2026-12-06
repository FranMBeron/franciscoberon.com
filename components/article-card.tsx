import Image from "next/image"
import Link from "next/link"
import { formatDate, type ArticleMeta } from "@/lib/mdx"

export function ArticleMetaLine({ article }: { article: Pick<ArticleMeta, "date" | "readingMinutes"> }) {
  return (
    <p className="font-mono text-[0.72rem] tracking-wide text-faint">
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden className="mx-2 text-accent/70">·</span>
      {article.readingMinutes} min read
    </p>
  )
}

export default function ArticleCard({ article }: { article: ArticleMeta }) {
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
      <h3 className="font-display text-[1.75rem] leading-[1.1] text-foreground">
        <Link
          href={`/articles/${article.slug}`}
          className="bg-[length:0%_1px] bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 after:absolute after:inset-0 group-hover:bg-[length:100%_1px]"
        >
          {article.title}
        </Link>
      </h3>
      {article.excerpt && (
        <p className="mt-3 text-[1.05rem] leading-[1.6] text-foreground/65">{article.excerpt}</p>
      )}
      <div className="mt-4">
        <ArticleMetaLine article={article} />
      </div>
    </article>
  )
}
