import type { Metadata } from "next"
import { getDictionary, type Locale } from "@/lib/i18n"

/** Static share card (public/og-image.png), shared by both locales. */
export const shareImage = { url: "/og-image.png", width: 1200, height: 630, alt: "Francisco Beron" }

/**
 * Site-wide Open Graph fields. Next replaces (not merges) `openGraph` when a page
 * sets it, so pages spread this in to keep the share card, title and locale.
 */
export function siteOpenGraph(lang: Locale) {
  const t = getDictionary(lang)
  return {
    title: "Francisco Beron",
    description: t.meta.ogDescription,
    siteName: "Francisco Beron",
    locale: t.ogLocale,
    images: [shareImage],
    type: "website",
  } satisfies Metadata["openGraph"]
}
