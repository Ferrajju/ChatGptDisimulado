import Link from "next/link"
import { Home } from "lucide-react"

const SECTIONS = [
  {
    title: "El disfraz perfecto",
    items: [
      "Interfaz idéntica a la Búsqueda de Google",
      "ChatGPT trabajando en segundo plano",
      "Resultados de búsqueda falsos pero realistas",
      "Nadie sospechará que es IA generativa",
    ],
  },
  {
    title: "Cómo funciona",
    items: [
      "Haz cualquier pregunta: ChatGPT la responde y la disfraza como resultados de búsqueda",
      "La respuesta real aparece repartida en las descripciones de los primeros resultados",
      "Cada resultado tiene un título y un sitio web diferentes y convincentes",
    ],
  },
  {
    title: "Navegación",
    items: ["Para volver a la pantalla inicial, haz clic en el logo de Google de la esquina superior izquierda"],
  },
]

export function InstructionsPanel() {
  return (
    <section className="max-w-[600px] rounded-2xl border border-g-border p-6">
      <h2 className="text-balance text-[22px] leading-7 text-g-text">DisimulateGPT: ChatGPT escondido en Google</h2>
      <p className="mt-3 text-sm leading-[22px] text-g-text-2">
        Esto no es Google: es ChatGPT disfrazado con la interfaz de la Búsqueda de Google, para usar la inteligencia
        artificial sin que nadie se dé cuenta.
      </p>
      {SECTIONS.map((section) => (
        <div key={section.title} className="mt-6 border-t border-g-border pt-4">
          <h3 className="text-base font-medium text-g-text">{section.title}</h3>
          <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm leading-[22px] text-g-text-2">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-g-accent px-5 text-sm font-medium text-g-bg hover:opacity-90"
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        Volver a la pantalla inicial
      </Link>
    </section>
  )
}
