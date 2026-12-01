import Image from "next/image"
import { Grip } from "lucide-react"

export const AVATAR_URL =
  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12632557-PlP27PIQcJoCGJ0EWGsxOAnw3DVAaB.png"

export function AccountActions() {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Aplicaciones de Google"
        className="flex h-10 w-10 items-center justify-center rounded-full text-g-text transition-colors hover:bg-g-surface"
      >
        <Grip className="h-6 w-6" />
      </button>
      <button
        type="button"
        aria-label="Cuenta de Google"
        className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-g-surface"
      >
        <Image src={AVATAR_URL} alt="" width={32} height={32} className="h-8 w-8 rounded-full" />
      </button>
    </div>
  )
}
