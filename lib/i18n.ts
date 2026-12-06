import en, { type Dictionary } from "@/content/i18n/en"
import es from "@/content/i18n/es"

export const locales = ["en", "es"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"
export const LOCALE_COOKIE = "preferred-lang"

const dictionaries: Record<Locale, Dictionary> = { en, es }

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang]
}

export function otherLocale(lang: Locale): Locale {
  return lang === "en" ? "es" : "en"
}

/** Public URL for a path in a language: English is unprefixed, Spanish lives under /es. */
export function localePath(lang: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`
  if (lang === defaultLocale) return clean
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`
}

/**
 * Canonical + hreflang alternates for a page. `available` limits the
 * alternates to languages where the page exists (e.g. untranslated articles).
 */
export function alternatesFor(lang: Locale, path: string, available: readonly Locale[] = locales) {
  const languages: Record<string, string> = {}
  for (const l of available) languages[l] = localePath(l, path)
  if (available.includes(defaultLocale)) languages["x-default"] = localePath(defaultLocale, path)
  return { canonical: localePath(lang, path), languages }
}

/** en: "Dec 6, 2026" · es: "6 dic 2026". Formatted in UTC so build machines don't shift the day. */
export function formatDate(isoDate: string, lang: Locale): string {
  const date = new Date(`${isoDate}T00:00:00Z`)
  if (lang === "es") {
    const parts = new Intl.DateTimeFormat("es-AR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).formatToParts(date)
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
    return `${get("day")} ${get("month").replace(".", "")} ${get("year")}`
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
}

/** Narrows a route param; the [lang] layout already 404s anything else. */
export function toLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale
}
