import Image from "next/image"
import Link from "next/link"
import { Pencil } from "lucide-react"
import { AccountActions } from "@/components/google/account-actions"
import { HomeSearch } from "@/components/google/home-search"
import { Shortcuts } from "@/components/google/shortcuts"
import { GOOGLE_LOGO_URL } from "@/components/google/constants"

export default function NewTabPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-g-bg">
      <header className="flex h-16 items-center justify-end gap-1 px-4">
        <Link href="#" className="rounded-full px-2 py-1 text-[13px] text-g-text hover:underline">
          Gmail
        </Link>
        <Link href="#" className="rounded-full px-2 py-1 text-[13px] text-g-text hover:underline">
          Imágenes
        </Link>
        <AccountActions />
      </header>

      <main className="flex flex-1 flex-col items-center px-4 pt-[12vh]">
        <h1 className="sr-only">Google</h1>
        <Image
          src={GOOGLE_LOGO_URL}
          alt="Google"
          width={272}
          height={92}
          priority
          className="mb-8 h-auto w-[272px] max-w-[70vw]"
        />
        <div className="w-full max-w-[584px]">
          <HomeSearch />
        </div>
        <div className="mt-6">
          <Shortcuts />
        </div>
      </main>

      <button
        type="button"
        className="fixed bottom-4 right-4 flex h-9 items-center gap-2 rounded-full bg-g-surface px-3 text-[13px] font-medium text-g-accent transition-colors hover:bg-g-surface-hover sm:px-4"
      >
        <Pencil className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Personalizar Chrome</span>
        <span className="sr-only sm:hidden">Personalizar Chrome</span>
      </button>
    </div>
  )
}
