import { ChevronRight } from "lucide-react"

const PAGES = Array.from({ length: 10 }, (_, i) => i + 1)
const FOOTER_LINKS = ["Ayuda", "Enviar comentarios", "Privacidad", "Términos"]

export function Pagination() {
  return (
    <nav aria-label="Paginación" className="flex max-w-[600px] items-center justify-center gap-1 py-10 text-sm">
      {PAGES.map((page) =>
        page === 1 ? (
          <span key={page} aria-current="page" className="flex h-10 w-8 items-center justify-center text-g-text">
            {page}
          </span>
        ) : (
          <a key={page} href="#" className="flex h-10 w-8 items-center justify-center text-g-link hover:underline">
            {page}
          </a>
        ),
      )}
      <a href="#" className="ml-4 flex items-center gap-1 text-g-link hover:underline">
        Siguiente
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </nav>
  )
}

export function ResultsFooter() {
  return (
    <footer className="bg-g-footer text-sm text-g-muted">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-g-border px-4 py-4 lg:pl-[180px]">
        <span className="text-g-text-2">España</span>
        <span aria-hidden="true">·</span>
        <span>Según tu historial de ubicaciones</span>
        <span aria-hidden="true">·</span>
        <a href="#" className="text-g-link hover:underline">
          Actualizar ubicación
        </a>
      </div>
      <div className="flex flex-wrap gap-x-7 gap-y-2 px-4 py-4 lg:pl-[180px]">
        {FOOTER_LINKS.map((link) => (
          <a key={link} href="#" className="hover:underline">
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
