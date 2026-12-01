"use client"

import { useState, useEffect, useMemo } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { AccountActions } from "@/components/google/account-actions"
import { GOOGLE_LOGO_URL } from "@/components/google/constants"
import { InstructionsPanel } from "@/components/google/instructions-panel"
import { RelatedQuestions } from "@/components/google/related-questions"
import { ResultItem, type SearchResult } from "@/components/google/result-item"
import { Pagination, ResultsFooter } from "@/components/google/results-footer"
import { SearchBox } from "@/components/google/search-box"
import { SearchTabs } from "@/components/google/search-tabs"

interface ChatGPTResponse {
  response?: string
  error?: string
}

async function getChatGPTResponse(query: string): Promise<string> {
  try {
    const response = await fetch("/api/chatgpt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    })

    const data: ChatGPTResponse = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`)
    }

    if (!data.response) {
      throw new Error("No se recibió respuesta")
    }

    return data.response
  } catch (error) {
    console.error("Error in getChatGPTResponse:", error)
    throw error
  }
}

// Demo responses for when query is "demo"
const demoResponses = [
  "La inteligencia artificial (IA) es una rama de la informática que se centra en crear sistemas capaces de realizar tareas que normalmente requieren inteligencia humana.",
  "Los algoritmos de machine learning permiten a las máquinas aprender y mejorar automáticamente a través de la experiencia sin ser programadas explícitamente para cada tarea específica.",
  "El procesamiento de lenguaje natural (NLP) es una subdisciplina de la IA que se enfoca en la interacción entre computadoras y lenguajes humanos, permitiendo que las máquinas comprendan, interpreten y generen texto humano.",
  "Las redes neuronales artificiales están inspiradas en el funcionamiento del cerebro humano y consisten en capas interconectadas de nodos que procesan información de manera similar a las neuronas.",
  "El deep learning utiliza redes neuronales profundas con múltiples capas ocultas para modelar y entender patrones complejos en grandes conjuntos de datos.",
  "Los sistemas de visión por computadora permiten a las máquinas interpretar y analizar contenido visual del mundo real, incluyendo imágenes y videos.",
  "La automatización inteligente combina IA con tecnologías de automatización para crear sistemas que pueden tomar decisiones y ejecutar tareas complejas de forma autónoma.",
  "Los chatbots y asistentes virtuales utilizan técnicas de IA para mantener conversaciones naturales con usuarios y proporcionar respuestas útiles y contextualmente relevantes.",
]

// Expanded Lorem Ipsum variations for more natural-looking results
const loremIpsumVariations = [
  // Very short (30-50 chars)
  "Lorem ipsum dolor sit amet, consectetur adipiscing.",
  "Sed do eiusmod tempor incididunt ut labore.",
  // Short (80-120 chars)
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  // Medium (150-200 chars)
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa.",
  // Long (250-300 chars)
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.",
  "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  // Very long (350+ chars)
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint.",
  "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
]

function getRandomLoremIpsum(seed: number): string {
  return loremIpsumVariations[seed % loremIpsumVariations.length]
}

function generateFakeUrl(query: string, index: number): string {
  const domains = [
    "wikipedia.org",
    "enciclopedia.net",
    "definiciones.com",
    "conceptos.edu",
    "academia.org",
    "ciencia.info",
    "conocimiento.net",
    "estudios.com",
    "investigacion.edu",
    "recursos.org",
    "biblioteca.net",
    "documentacion.com",
    "referencias.info",
    "archivos.edu",
    "repositorio.org",
    "datos.net",
    "informacion.com",
    "contenidos.edu",
    "material.org",
    "documentos.net",
  ]
  const paths = [
    "wiki",
    "articulo",
    "definicion",
    "concepto",
    "tema",
    "entrada",
    "documento",
    "recurso",
    "contenido",
    "pagina",
    "archivo",
    "referencia",
    "guia",
    "manual",
    "texto",
    "informe",
    "estudio",
    "analisis",
    "resumen",
    "explicacion",
  ]
  const subpaths = [
    "completo",
    "detallado",
    "general",
    "basico",
    "avanzado",
    "especializado",
    "principal",
    "secundario",
    "adicional",
    "complementario",
    "especifico",
    "relacionado",
  ]

  const domain = domains[index % domains.length]
  const path = paths[Math.floor((index * 7) % paths.length)] // Use deterministic selection
  const subpath = subpaths[Math.floor((index * 11) % subpaths.length)] // Use deterministic selection
  const sanitizedQuery = query.toLowerCase().replace(/\s+/g, "-")

  return `https://www.${domain}/${path}/${sanitizedQuery}-${subpath}`
}

function generateSiteName(index: number): string {
  const siteNames = [
    "Wikipedia",
    "Enciclopedia",
    "Definiciones",
    "Conceptos",
    "Academia",
    "Ciencia Info",
    "Conocimiento",
    "Estudios",
    "Investigación",
    "Recursos",
    "Biblioteca",
    "Documentación",
    "Referencias",
    "Archivos",
    "Repositorio",
    "Datos",
    "Información",
    "Contenidos",
    "Material",
    "Documentos",
  ]
  return siteNames[index % siteNames.length]
}

function generateUniqueTitle(query: string, index: number, isRealResult: boolean): string {
  const prefixes = [
    "Guía completa:",
    "Descubre",
    "Todo sobre",
    "Análisis de",
    "Explicación detallada:",
    "Entendiendo",
    "Conceptos básicos de",
    "Manual práctico:",
    "Información esencial sobre",
    "Lo que debes saber de",
    "Aspectos fundamentales de",
    "Explorando",
    "Guía definitiva de",
    "Características principales de",
    "Fundamentos de",
    "Introducción a",
    "Comprendiendo",
    "Detalles sobre",
    "Profundizando en",
    "Resumen de",
  ]

  const suffixes = [
    "Una perspectiva completa",
    "En profundidad",
    "Explicado paso a paso",
    "Conceptos clave",
    "Lo esencial",
    "Guía básica",
    "Análisis detallado",
    "Información actualizada",
    "Aspectos importantes",
    "Visión general",
    "Datos fundamentales",
    "Conocimientos básicos",
    "Detalles importantes",
    "Aspectos destacados",
    "Puntos clave",
    "Información relevante",
  ]

  const prefix = prefixes[index % prefixes.length]
  const suffix = suffixes[Math.floor((index * 13) % suffixes.length)] // Use deterministic selection

  // For demo mode, use "inteligencia artificial" as the topic
  const displayQuery = query.toLowerCase() === "demo" ? "inteligencia artificial" : query

  return isRealResult ? `${prefix} ${displayQuery} - ${suffix}` : `${prefix} ${displayQuery}`
}

function generateRelatedQuestions(query: string): string[] {
  // For demo mode, use predefined questions about AI
  if (query.toLowerCase() === "demo") {
    return [
      "¿Qué es la inteligencia artificial y para qué sirve?",
      "¿Qué es machine learning?",
      "¿Para qué se utiliza el deep learning?",
      "¿Quién inventó la inteligencia artificial?",
    ]
  }

  const questionTemplates = [
    `¿Qué es ${query} y para qué sirve?`,
    `¿Qué es ${query}?`,
    `¿Para qué se utiliza ${query}?`,
    `¿Quién es el dueño de ${query}?`,
    `¿Cómo funciona ${query}?`,
    `¿Cuáles son las características de ${query}?`,
    `¿Dónde se puede encontrar ${query}?`,
    `¿Cuándo se creó ${query}?`,
  ]

  return questionTemplates.slice(0, 4).map((template) => template)
}

function splitResponseIntoFragments(response: string): string[] {
  return response
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.length > 15)
    .map((s) => s.trim())
}


const RESULT_DATES = ["hace 3 días", "12 mar 2025", "hace 2 semanas", "28 oct 2024", "5 jun 2025"]

function ResultsSkeleton() {
  return (
    <div className="flex max-w-[600px] flex-col gap-10" aria-busy="true" aria-label="Cargando resultados">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex animate-pulse flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="h-[26px] w-[26px] rounded-full bg-g-surface" />
            <div className="flex flex-col gap-1.5">
              <div className="h-3 w-28 rounded bg-g-surface" />
              <div className="h-2.5 w-48 rounded bg-g-surface" />
            </div>
          </div>
          <div className="h-5 w-3/4 rounded bg-g-surface" />
          <div className="h-3.5 w-full rounded bg-g-surface" />
          <div className="h-3.5 w-5/6 rounded bg-g-surface" />
        </div>
      ))}
    </div>
  )
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="max-w-[600px] py-6">
      <p className="text-base text-g-text">Se ha producido un error al procesar tu búsqueda.</p>
      <p className="mt-2 text-sm leading-[22px] text-g-muted">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 h-9 rounded-full border border-g-border px-4 text-sm font-medium text-g-accent hover:bg-g-surface"
      >
        Reintentar
      </button>
    </div>
  )
}

export default function SearchResults() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get("q") || ""
  const [searchQuery, setSearchQuery] = useState(query)
  const [results, setResults] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setSearchQuery(query)
    if (query) document.title = `${query} - Buscar con Google`
  }, [query])

  const handleSearch = () => {
    const trimmed = searchQuery.trim()
    if (trimmed && trimmed !== query) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`)
    }
  }

  const searchResultsData = useMemo<SearchResult[]>(() => {
    const totalResults = Math.max(20, results.length + 10)
    return Array.from({ length: totalResults }, (_, index) => ({
      siteName: generateSiteName(index),
      url: generateFakeUrl(query, index),
      title: generateUniqueTitle(query, index, index < results.length),
      description: index < results.length ? results[index] : getRandomLoremIpsum(index),
      date: index % 3 === 1 ? RESULT_DATES[index % RESULT_DATES.length] : undefined,
    }))
  }, [query, results])

  const relatedAnswers = useMemo(
    () => (results.length > 0 ? results : loremIpsumVariations.slice(2, 6)),
    [results],
  )

  useEffect(() => {
    async function fetchResults() {
      if (!query) return
      setIsLoading(true)
      setError(null)

      try {
        if (query.toLowerCase() === "instrucciones") {
          await new Promise((resolve) => setTimeout(resolve, 500))
          setResults([])
        } else if (query.toLowerCase() === "demo") {
          await new Promise((resolve) => setTimeout(resolve, 1000))
          setResults(demoResponses)
        } else {
          const response = await getChatGPTResponse(query)
          setResults(splitResponseIntoFragments(response))
        }
      } catch (error) {
        console.error("Error fetching results:", error)
        setError(error instanceof Error ? error.message : "Error al procesar tu consulta")
      } finally {
        setIsLoading(false)
      }
    }

    fetchResults()
  }, [query, attempt])

  return (
    <div className="flex min-h-dvh flex-col bg-g-bg text-g-text">
      <header className="sticky top-0 z-50 bg-g-bg">
        <div className="flex items-center gap-4 px-4 pt-5 lg:gap-0 lg:pl-7">
          <Link href="/" aria-label="Ir a la página principal" className="shrink-0 lg:w-[152px]">
            <Image src={GOOGLE_LOGO_URL} alt="Google" width={92} height={30} priority className="h-auto w-[92px]" />
          </Link>
          <SearchBox
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={handleSearch}
            variant="results"
            className="max-w-[692px] flex-1"
          />
          <div className="ml-auto hidden shrink-0 pl-4 sm:block">
            <AccountActions />
          </div>
        </div>
        <div className="mt-3">
          <SearchTabs />
        </div>
      </header>

      <main className="flex-1 px-4 pt-6 lg:pl-[180px]">
        <h1 className="sr-only">Resultados de búsqueda</h1>
        {isLoading ? (
          <ResultsSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={() => setAttempt((n) => n + 1)} />
        ) : query.toLowerCase() === "instrucciones" ? (
          <InstructionsPanel />
        ) : (
          <>
            {searchResultsData.map((result, index) => (
              <div key={result.url}>
                {index === 3 && (
                  <RelatedQuestions questions={generateRelatedQuestions(query)} answers={relatedAnswers} />
                )}
                <ResultItem result={result} index={index} />
              </div>
            ))}
            <Pagination />
          </>
        )}
      </main>

      <ResultsFooter />
    </div>
  )
}
