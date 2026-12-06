import Link from "next/link"
import LangSwitch from "@/components/lang-switch"
import { getDictionary, localePath, type Locale } from "@/lib/i18n"

/** Header for inner pages: name back home, the Articles link and the EN/ES selector. */
export default function SiteHeader({ lang, hrefs }: { lang: Locale; hrefs: Record<Locale, string> }) {
  const t = getDictionary(lang)
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-7 sm:px-10">
      <Link href={localePath(lang, "/")} className="group font-display text-[1.45rem] leading-none text-foreground">
        Francisco <span className="italic text-foreground/60 transition-colors group-hover:text-foreground">Beron</span>
      </Link>
      <div className="flex items-center gap-6 sm:gap-8">
        <nav aria-label={t.nav.ariaLabel}>
          <Link href={localePath(lang, "/articles")} className="label link-underline pb-0.5 text-muted hover:text-foreground">
            {t.nav.articles}
          </Link>
        </nav>
        <span aria-hidden className="h-3 w-px bg-border" />
        <LangSwitch lang={lang} hrefs={hrefs} label={t.nav.language} />
      </div>
    </header>
  )
}
