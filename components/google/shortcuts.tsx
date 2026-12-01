import Image from "next/image"
import { Plus } from "lucide-react"

const SHORTCUTS = [
  {
    name: "Moodle",
    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/moodle-Q6cQeovD5w9qfXePBMSL6sCpPHGYcj.png",
  },
  {
    name: "Drive",
    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/descarga-zLcHPnMEOWWHJCRwwHCSG54labCEsA.png",
  },
]

const tileClass =
  "flex h-28 w-28 flex-col items-center justify-center gap-3 rounded-xl text-g-text transition-colors hover:bg-g-surface"

export function Shortcuts() {
  return (
    <nav aria-label="Accesos directos" className="flex flex-wrap justify-center gap-1">
      {SHORTCUTS.map((shortcut) => (
        <button key={shortcut.name} type="button" className={tileClass}>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-g-surface-hover">
            <Image src={shortcut.icon} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
          </span>
          <span className="max-w-24 truncate text-[13px]">{shortcut.name}</span>
        </button>
      ))}
      <button type="button" className={tileClass}>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-g-surface-hover">
          <Plus className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="max-w-24 truncate text-[13px]">Añadir acceso</span>
      </button>
    </nav>
  )
}
