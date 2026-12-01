"use client"

import type React from "react"
import { useRef } from "react"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { GoogleLensIcon, GoogleMicIcon } from "./icons"

interface SearchBoxProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  variant?: "home" | "results"
  autoFocus?: boolean
  className?: string
}

export function SearchBox({ value, onChange, onSubmit, variant = "home", autoFocus, className }: SearchBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const isHome = variant === "home"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  const handleClear = () => {
    onChange("")
    inputRef.current?.focus()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn("w-full", className)}>
      <div
        className={cn(
          "flex h-12 items-center rounded-full bg-g-surface text-g-text transition-[background-color,box-shadow] hover:bg-g-surface-hover hover:shadow-[0_1px_6px_0_rgba(23,23,23,0.9)] focus-within:bg-g-surface-hover focus-within:shadow-[0_1px_6px_0_rgba(23,23,23,0.9)]",
          isHome ? "pl-4 pr-2" : "pl-5 pr-1",
        )}
      >
        {isHome && <Search className="mr-3 h-5 w-5 shrink-0 text-g-muted" aria-hidden="true" />}
        <input
          ref={inputRef}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          aria-label="Buscar"
          autoFocus={autoFocus}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isHome ? "Buscar con Google o escribir una URL" : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-base text-g-text outline-none placeholder:text-g-muted"
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Borrar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-g-muted hover:text-g-text"
          >
            <X className="h-6 w-6" strokeWidth={1.75} />
          </button>
        )}
        {!isHome && value && <span className="mx-1 h-6 w-px shrink-0 bg-g-muted/40" aria-hidden="true" />}
        <button
          type="button"
          aria-label="Búsqueda por voz"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        >
          <GoogleMicIcon className="h-6 w-6" />
        </button>
        <button
          type="button"
          aria-label="Buscar por imagen"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        >
          <GoogleLensIcon className="h-6 w-6" />
        </button>
        {!isHome && (
          <button
            type="submit"
            aria-label="Buscar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-g-accent"
          >
            <Search className="h-5 w-5" strokeWidth={2.25} />
          </button>
        )}
      </div>
    </form>
  )
}
