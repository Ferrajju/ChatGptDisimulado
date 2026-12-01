"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { SearchBox } from "./search-box"

export function HomeSearch() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSubmit = () => {
    const trimmed = query.trim()
    if (trimmed) router.push(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return <SearchBox value={query} onChange={setQuery} onSubmit={handleSubmit} variant="home" autoFocus />
}
