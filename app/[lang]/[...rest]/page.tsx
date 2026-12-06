import { notFound } from "next/navigation"

// Any unknown path under a language renders that language's not-found page
// (there is no root layout above [lang] to host a global one).
export default function CatchAll() {
  notFound()
}
