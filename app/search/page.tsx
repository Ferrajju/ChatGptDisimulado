import { Suspense } from "react"
import SearchResults from "./SearchResults"

export default function SearchPage() {
  return (
    <Suspense
      fallback={<div className="min-h-dvh bg-g-bg" aria-busy="true" />}
    >
      <SearchResults />
    </Suspense>
  )
}
