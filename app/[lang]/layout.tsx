import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, Instrument_Serif, Newsreader } from "next/font/google"
import { getDictionary, locales, toLocale } from "@/lib/i18n"
import "../globals.css"

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

const serif = Newsreader({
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
  const t = getDictionary(toLocale((await params).lang))

  return {
    metadataBase: new URL("https://franciscoberon.com"),
    title: {
      default: "Francisco Beron",
      template: "%s · Francisco Beron",
    },
    description: t.meta.siteDescription,
    openGraph: {
      title: "Francisco Beron",
      description: t.meta.ogDescription,
      siteName: "Francisco Beron",
      locale: t.ogLocale,
      images: [{ url: "/fran-window.jpg", width: 1200, height: 1600 }],
      type: "website",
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
    <html lang={lang} className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain min-h-screen">{children}</body>
    </html>
  )
}
