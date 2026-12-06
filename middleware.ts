import { NextResponse, type NextRequest } from "next/server"

/**
 * Language routing. English is served unprefixed (/, /articles/...) by
 * rewriting internally to /en/...; Spanish lives under /es. Explicit /en/...
 * URLs redirect to the unprefixed version so each page has a single URL.
 * There is deliberately no browser-language detection or cookie redirect.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3) || "/"
    return NextResponse.redirect(url, 308)
  }

  if (pathname === "/es" || pathname.startsWith("/es/")) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Skip Next internals and anything that looks like a file (images, icons, robots.txt...).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
}
