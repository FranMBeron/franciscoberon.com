"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n"

/**
 * EN / ES selector. Links to the same page in the other language and stores
 * the choice in a cookie as a preference only: nothing ever redirects on it.
 */
export default function LangSwitch({
  lang,
  hrefs,
  label,
  tone = "page",
  className,
}: {
  lang: Locale
  hrefs: Record<Locale, string>
  label: string
  tone?: "page" | "cover"
  className?: string
}) {
  const remember = (value: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${value}; path=/; max-age=31536000; samesite=lax`
  }

  return (
    <nav aria-label={label} className={cn("flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-label", className)}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && (
            <span aria-hidden className={tone === "cover" ? "text-white/30" : "text-faint/60"}>
              /
            </span>
          )}
          {l === lang ? (
            <span aria-current="true" className={tone === "cover" ? "text-white" : "text-foreground"}>
              {l}
            </span>
          ) : (
            <Link
              href={hrefs[l]}
              hrefLang={l}
              lang={l}
              onClick={() => remember(l)}
              className={cn(
                "link-underline transition-colors",
                tone === "cover" ? "text-white/55 hover:text-white" : "text-faint hover:text-foreground",
              )}
            >
              {l}
            </Link>
          )}
        </span>
      ))}
    </nav>
  )
}
