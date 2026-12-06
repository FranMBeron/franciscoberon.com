import Link from "next/link"
import SiteHeader from "@/components/site-header"

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-6 sm:px-10">
        <p className="label text-accent">404</p>
        <h1 className="mt-4 font-display text-[clamp(3rem,10vw,6rem)] leading-[0.95] text-foreground">
          Nothing <span className="italic text-foreground/60">here.</span>
        </h1>
        <p className="mt-6 max-w-md text-[1.1rem] leading-relaxed text-muted">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-10 flex gap-8">
          <Link href="/" className="label link-underline text-foreground">
            Home
          </Link>
          <Link href="/articles" className="label link-underline text-foreground">
            Articles
          </Link>
        </div>
      </main>
    </>
  )
}
