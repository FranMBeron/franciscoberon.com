"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export interface IndexItem {
  id: string
  label: string
}

/**
 * Sticky section index with scrollspy (native IntersectionObserver).
 * Desktop: vertical list in the right gutter. Mobile: compact top bar.
 */
export default function SectionIndex({
  items,
  heading,
  ariaLabel,
}: {
  items: IndexItem[]
  heading: string
  ariaLabel: string
}) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const visible = new Map<string, boolean>()

    // A thin band across the upper-middle of the viewport decides which
    // section is "current"; the first section intersecting it wins.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting)
        const current = items.find(({ id }) => visible.get(id))
        if (current) setActive(current.id)
      },
      { rootMargin: "-35% 0px -60% 0px" },
    )
    sections.forEach((section) => observer.observe(section))

    // The last section is usually too short to reach the band: pin it at page end.
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) setActive(items[items.length - 1].id)
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [items])

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        // mobile: full-bleed sticky bar
        "sticky top-0 z-30 -mx-6 min-w-0 border-b border-border bg-background/80 px-6 backdrop-blur-md sm:-mx-10 sm:px-10",
        // desktop: quiet vertical index in the right column
        "lg:col-start-2 lg:row-start-1 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:pt-28 lg:backdrop-blur-none",
      )}
    >
      <p className="label hidden pb-5 lg:block">{heading}</p>
      <ol className="flex gap-4 overflow-x-auto sm:gap-7 py-3.5 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:py-0">
        {items.map((item, i) => {
          const isActive = item.id === active
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                onClick={() => setActive(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "group relative flex items-center gap-3 py-1 text-[0.9rem] transition-colors lg:text-[0.95rem] duration-300",
                  isActive ? "text-foreground" : "text-faint hover:text-muted",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "hidden h-px bg-accent transition-all duration-500 ease-out lg:block",
                    isActive ? "w-6 opacity-100" : "w-2 opacity-40 group-hover:w-4",
                  )}
                />
                <span className="font-mono text-[0.65rem] tracking-label text-accent/80 lg:hidden">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "whitespace-nowrap",
                    isActive && "lg:italic",
                    // mobile active marker
                    "after:absolute after:-bottom-[13px] after:left-0 after:h-px after:bg-accent after:transition-all after:duration-500 lg:after:hidden",
                    isActive ? "after:w-full" : "after:w-0",
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
