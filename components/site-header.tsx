import Link from "next/link"

/** Simple header for inner pages: name back home, and the Articles link. */
export default function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-7 sm:px-10">
      <Link href="/" className="group font-display text-[1.45rem] leading-none text-foreground">
        Francisco <span className="italic text-foreground/60 transition-colors group-hover:text-foreground">Beron</span>
      </Link>
      <nav aria-label="Main">
        <Link href="/articles" className="label link-underline pb-0.5 text-muted hover:text-foreground">
          Articles
        </Link>
      </nav>
    </header>
  )
}
