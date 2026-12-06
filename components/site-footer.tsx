import Link from "next/link"
import { getDictionary, localePath, type Locale } from "@/lib/i18n"

export default function SiteFooter({ lang }: { lang: Locale }) {
  const t = getDictionary(lang)
  return (
    <div className="mx-auto mt-28 max-w-5xl px-6 sm:px-10">
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-10">
        <span className="label text-faint">© {new Date().getFullYear()} Francisco Beron</span>
        <Link href={localePath(lang, "/")} className="label link-underline text-faint hover:text-muted">
          {t.footer.home}
        </Link>
      </footer>
    </div>
  )
}
