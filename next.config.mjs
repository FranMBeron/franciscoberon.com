/** @type {import('next').NextConfig} */
const nextConfig = {
  // Redirects run before middleware, so these see the public (unprefixed) URLs.
  async redirects() {
    return [
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/blog/:slug", destination: "/articles/:slug", permanent: true },
      { source: "/es/blog", destination: "/es/articles", permanent: true },
      { source: "/es/blog/:slug", destination: "/es/articles/:slug", permanent: true },
    ]
  },
}

export default nextConfig
