import { MoreVertical } from "lucide-react"

export interface SearchResult {
  siteName: string
  url: string
  title: string
  description: string
  date?: string
}

const FAVICON_COLORS = ["#8ab4f8", "#81c995", "#fdd663", "#f28b82", "#c58af9", "#78d9ec"]

function toBreadcrumb(url: string) {
  const [origin, ...segments] = url.replace(/^https?:\/\//, "").split("/")
  return { origin: `https://${origin}`, path: segments.filter(Boolean) }
}

export function ResultItem({ result, index }: { result: SearchResult; index: number }) {
  const { origin, path } = toBreadcrumb(result.url)
  const color = FAVICON_COLORS[index % FAVICON_COLORS.length]

  return (
    <article className="mb-8 max-w-[600px]">
      <div className="flex items-center gap-3">
        <span
          className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border border-g-border bg-g-text"
          aria-hidden="true"
        >
          <span
            className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] text-[11px] font-bold text-g-bg"
            style={{ backgroundColor: color }}
          >
            {result.siteName.charAt(0)}
          </span>
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm leading-5 text-g-text">{result.siteName}</span>
          <span className="flex min-w-0 items-center text-xs leading-[18px] text-g-text-2">
            <span className="truncate">
              {origin}
              {path.length > 0 && <span className="text-g-muted">{` › ${path.join(" › ")}`}</span>}
            </span>
            <button
              type="button"
              aria-label={`Más información sobre ${result.siteName}`}
              className="ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-g-text-2 hover:bg-g-surface"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </span>
        </div>
      </div>
      <h3 className="pb-1 pt-1.5 text-xl leading-[26px]">
        <a href="#" className="text-g-link hover:underline visited:text-[#c58af9]">
          {result.title}
        </a>
      </h3>
      <p className="text-pretty text-sm leading-[22px] text-g-text-2">
        {result.date && <span className="text-g-muted">{`${result.date} — `}</span>}
        {result.description}
      </p>
    </article>
  )
}
