import { ArrowUpRight } from "lucide-react"

export const socialLinks = [
  { name: "GitHub", handle: "@FranMBeron", href: "https://github.com/FranMBeron" },
  { name: "X", handle: "@BFranROCK", href: "https://x.com/BFranROCK" },
  {
    name: "LinkedIn",
    handle: "in/francisco-mateo-beron",
    href: "https://www.linkedin.com/in/francisco-mateo-beron/",
  },
] as const

export default function SocialLinks() {
  return (
    <ul className="border-t border-border">
      {socialLinks.map((link) => (
        <li key={link.name} className="border-b border-border">
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-baseline justify-between gap-6 py-5 transition-colors"
          >
            <span className="font-display text-3xl text-foreground transition-transform duration-500 ease-out group-hover:translate-x-2 sm:text-4xl">
              {link.name}
            </span>
            <span className="flex min-w-0 items-center gap-2 font-mono text-xs text-faint transition-colors duration-300 group-hover:text-accent">
              <span className="truncate">{link.handle}</span>
              <ArrowUpRight
                aria-hidden
                className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
