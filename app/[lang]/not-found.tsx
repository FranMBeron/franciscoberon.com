"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import SiteHeader from "@/components/site-header"
import { getDictionary, localePath, type Locale } from "@/lib/i18n"

// not-found receives no params, so the language comes from the visited URL.
export default function NotFound() {
  const pathname = usePathname() ?? "/"
  const lang: Locale = pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en"
  const t = getDictionary(lang)

  return (
    <>
      <title>{`${t.meta.notFoundTitle} · Francisco Beron`}</title>
      <SiteHeader lang={lang} hrefs={{ en: localePath("en", "/"), es: localePath("es", "/") }} />
      <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-6 sm:px-10">
        <p className="label text-accent">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,8.5vw,5.25rem)] font-light leading-[1] tracking-[-0.015em] text-foreground">
          {t.notFound.title} <span className="italic text-foreground/60">{t.notFound.emphasis}</span>
        </h1>
        <p className="mt-6 max-w-md text-[1.1rem] leading-relaxed text-muted">{t.notFound.body}</p>
        <div className="mt-10 flex gap-8">
          <Link href={localePath(lang, "/")} className="label link-underline text-foreground">
            {t.notFound.home}
          </Link>
          <Link href={localePath(lang, "/articles")} className="label link-underline text-foreground">
            {t.notFound.articles}
          </Link>
        </div>
      </main>
    </>
  )
}
