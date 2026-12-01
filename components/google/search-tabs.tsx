import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const TABS = ["Modo IA", "Todo", "Imágenes", "Videos", "Noticias", "Web", "Libros"]
const ACTIVE_TAB = "Todo"

export function SearchTabs() {
  return (
    <div className="border-b border-g-border">
      <nav
        aria-label="Tipos de búsqueda"
        className="flex items-center gap-1 overflow-x-auto px-4 lg:max-w-[calc(600px+180px+120px)] lg:pl-[168px]"
      >
        {TABS.map((tab) => {
          const active = tab === ACTIVE_TAB
          return (
            <a
              key={tab}
              href="#"
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative shrink-0 px-3 pb-3 pt-2 text-sm",
                active ? "font-medium text-g-text" : "text-g-text-2 hover:text-g-text",
              )}
            >
              {tab}
              {active && (
                <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-g-text" aria-hidden="true" />
              )}
            </a>
          )
        })}
        <button
          type="button"
          className="flex shrink-0 items-center gap-1 px-3 pb-3 pt-2 text-sm text-g-text-2 hover:text-g-text"
        >
          Más
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="ml-auto flex shrink-0 items-center gap-1 px-3 pb-3 pt-2 text-sm text-g-text-2 hover:text-g-text"
        >
          Herramientas
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>
    </div>
  )
}
