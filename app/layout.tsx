import type { Metadata, Viewport } from "next"
import { IBM_Plex_Mono, Instrument_Serif, Newsreader } from "next/font/google"
import "./globals.css"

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

export const metadata: Metadata = {
  metadataBase: new URL("https://franciscoberon.com"),
  title: {
    default: "Francisco Beron",
    template: "%s · Francisco Beron",
  },
  description: "Francisco Beron. Engineering and Polymath. Thinking about thinking.",
  openGraph: {
    title: "Francisco Beron",
    description: "Engineering and Polymath. Thinking about thinking.",
    url: "/",
    siteName: "Francisco Beron",
    images: [{ url: "/fran-window.jpg", width: 1200, height: 1600 }],
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0d0f12",
  colorScheme: "dark",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain min-h-screen">{children}</body>
    </html>
  )
}
