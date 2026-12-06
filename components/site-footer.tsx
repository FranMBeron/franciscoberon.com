import Link from "next/link"

export default function SiteFooter() {
  return (
    <div className="mx-auto mt-28 max-w-5xl px-6 sm:px-10">
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-10">
        <span className="label text-faint">© {new Date().getFullYear()} Francisco Beron</span>
        <Link href="/" className="label link-underline text-faint hover:text-muted">
          Home
        </Link>
      </footer>
    </div>
  )
}
