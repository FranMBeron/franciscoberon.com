import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { IBM_Plex_Mono, Piazzolla } from "next/font/google"
import { getDictionary, locales, toLocale } from "@/lib/i18n"
import { shareImage, siteOpenGraph } from "@/lib/share"
import "../globals.css"

/** Boska (Indian Type Foundry, ITF Free Font License), self-hosted from app/fonts/boska. */
const boska = localFont({
  src: [
    { path: "../fonts/boska/Boska-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/boska/Boska-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "../fonts/boska/Boska-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/boska/Boska-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
})

const serif = Piazzolla({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
})

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
})

type Props = { params: Promise<{ lang: string }> }

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLocale((await params).lang)
  const t = getDictionary(lang)

  return {
    metadataBase: new URL("https://franciscoberon.com"),
    title: {
      default: "Francisco Beron",
      template: "%s · Francisco Beron",
    },
    description: t.meta.siteDescription,
    openGraph: siteOpenGraph(lang),
    twitter: {
      card: "summary_large_image",
      title: "Francisco Beron",
      description: t.meta.ogDescription,
      images: [shareImage],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
  }
}

export const viewport: Viewport = {
  themeColor: "#0d0f12",
  colorScheme: "dark",
}

/** Root layout lives under [lang] so <html lang> follows the route. */
export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  // Not-found renders can reach here without a valid param; fall back to English.
  const lang = toLocale((await params)?.lang ?? "")

  return (
    <html lang={lang} className={`${boska.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain min-h-screen">{children}</body>
    </html>
  )
}
