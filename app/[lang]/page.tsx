import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import LangSwitch from "@/components/lang-switch"
import SectionIndex, { type IndexItem } from "@/components/section-index"
import SocialLinks from "@/components/social-links"
import { home } from "@/content/home"
import type { Dictionary } from "@/content/i18n/en"
import { alternatesFor, getDictionary, localePath, toLocale, type Locale } from "@/lib/i18n"
import { siteOpenGraph } from "@/lib/share"
import portrait from "@/public/fran-window.jpg"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLocale((await params).lang)
  return {
    alternates: alternatesFor(lang, "/"),
    openGraph: { ...siteOpenGraph(lang), url: localePath(lang, "/") },
  }
}

export default async function Home({ params }: Props) {
  const lang = toLocale((await params).lang)
  const t = getDictionary(lang)
  const { whoIAm, howIThink } = home[lang]
  const sections: IndexItem[] = [
    { id: "who-i-am", label: t.sections.whoIAm.label },
    { id: "how-i-think", label: t.sections.howIThink.label },
    { id: "find-me", label: t.sections.findMe.label },
  ]

  return (
    <>
      <Cover lang={lang} t={t} />

      <main className="relative lg:ml-[46vw]">
        <div className="mx-auto grid max-w-[60rem] grid-cols-[minmax(0,1fr)] px-6 sm:px-10 lg:grid-cols-[minmax(0,1fr)_10.5rem] lg:gap-x-10 lg:px-12 xl:gap-x-14 xl:px-16">
          <SectionIndex items={sections} heading={t.index.heading} ariaLabel={t.index.ariaLabel} />

          <div className="lg:col-start-1 lg:row-start-1">
            <Section id="who-i-am" number={1} {...t.sections.whoIAm}>
              <div className="max-w-[36rem] space-y-6 text-[1.15rem] leading-[1.75] text-foreground/75">
                {whoIAm.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Section>

            <Section id="how-i-think" number={2} {...t.sections.howIThink}>
              <div className="max-w-[36rem] space-y-6 text-[1.15rem] leading-[1.75] text-foreground/75">
                {howIThink.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Section>

            <Section id="find-me" number={3} {...t.sections.findMe}>
              <p className="mb-10 text-[1.15rem] leading-[1.7] text-foreground/75">
                {t.findMe.before}
                <Link href={localePath(lang, "/articles")} className="link-underline text-accent">
                  {t.findMe.link}
                </Link>
                {t.findMe.after}
              </p>
              <SocialLinks />
            </Section>

            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-10">
              <span className="label text-faint">© {new Date().getFullYear()} Francisco Beron</span>
              <a href="#top" className="label link-underline text-faint hover:text-muted">
                {t.footer.backToTop}
              </a>
            </footer>
          </div>
        </div>
      </main>
    </>
  )
}

function Cover({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <aside
      id="top"
      className="relative h-[82svh] min-h-[540px] overflow-hidden bg-surface lg:fixed lg:inset-y-0 lg:left-0 lg:h-auto lg:min-h-0 lg:w-[46vw]"
    >
      {/* Soft fill behind the photo: the tiny blur placeholder, stretched and darkened.
          Lets the photo sit slightly smaller (more of the scene) with no empty bars. */}
      <div
        aria-hidden
        className="absolute inset-0 scale-110 bg-cover bg-center blur-2xl brightness-[0.55]"
        style={{ backgroundImage: `url(${portrait.blurDataURL})` }}
      />

      {/* The photo shown at ~87% of the panel height, top-anchored, edges feathered into the fill.
          The bottom edge sits under the text gradient. */}
      <div className="cover-photo absolute inset-x-0 top-0 h-[87%] lg:left-1/2 lg:right-auto lg:aspect-[3/4] lg:-translate-x-1/2">
        <Image
          src={portrait}
          alt={t.cover.portraitAlt}
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="animate-slow-zoom object-cover object-[30%_center] lg:object-center"
        />
      </div>

      {/* Tone the bright photo down and melt it into the page */}
      <div aria-hidden className="absolute inset-0 bg-[#0d0f12]/15" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-background via-background/70 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-r from-transparent to-background/60 lg:block"
      />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-10 sm:pb-12 lg:px-12 lg:pb-14 xl:px-16 xl:pb-16">
        <h1 className="animate-rise font-display text-[clamp(3.6rem,17vw,5.5rem)] font-light leading-[0.9] tracking-[-0.02em] text-white [animation-delay:150ms] lg:text-[clamp(4.5rem,7.2vw,8rem)]">
          Francisco
          <br />
          <span className="italic">Beron</span>
        </h1>

        <span
          aria-hidden
          className="mt-6 block h-px w-14 animate-fade-in bg-accent [animation-delay:500ms]"
        />

        <p className="mt-5 animate-rise text-[1.15rem] leading-snug text-white/85 [animation-delay:400ms] sm:text-xl">
          {t.cover.line1}
          <br />
          <span className="italic text-white/65">{t.cover.line2}</span>
        </p>

        <div className="mt-8 flex animate-rise flex-col items-start gap-6 [animation-delay:600ms]">
          <Link
            href={localePath(lang, "/articles")}
            className="group inline-flex items-center gap-3 border border-white/35 bg-white/[0.04] px-5 py-3 font-mono text-[0.7rem] uppercase tracking-label text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-background"
          >
            {t.cover.articles}
            <ArrowRight
              aria-hidden
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <LangSwitch
            lang={lang}
            hrefs={{ en: localePath("en", "/"), es: localePath("es", "/") }}
            label={t.nav.language}
            tone="cover"
          />
        </div>
      </div>
    </aside>
  )
}

function Section({
  id,
  number,
  title,
  emphasis,
  children,
}: {
  id: string
  number: number
  title: string
  emphasis: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-14 border-b border-border py-20 last-of-type:border-b-0 sm:py-24 lg:scroll-mt-0 lg:py-28"
    >
      <div className="mb-10 flex items-center gap-4">
        <span className="font-mono text-[0.7rem] tracking-label text-accent">
          {String(number).padStart(2, "0")}
        </span>
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
      <h2
        id={`${id}-title`}
        className="mb-10 font-display text-[2.75rem] font-light leading-[1.02] tracking-[-0.015em] text-foreground sm:text-[3.5rem] lg:text-[3.9rem]"
      >
        {title} <span className="italic text-foreground/60">{emphasis}</span>
      </h2>
      {children}
    </section>
  )
}
