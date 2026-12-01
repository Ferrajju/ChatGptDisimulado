"use client"

import { useState } from "react"
import { ChevronDown, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

interface RelatedQuestionsProps {
  questions: string[]
  answers: string[]
}

export function RelatedQuestions({ questions, answers }: RelatedQuestionsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section aria-labelledby="related-questions" className="mb-8 max-w-[600px]">
      <div className="mb-2 flex items-center justify-between">
        <h2 id="related-questions" className="text-[22px] leading-7 text-g-text">
          Otras preguntas de los usuarios
        </h2>
        <button
          type="button"
          aria-label="Más opciones"
          className="flex h-8 w-8 items-center justify-center rounded-full text-g-text-2 hover:bg-g-surface"
        >
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      <div className="border-b border-g-border">
        {questions.map((question, index) => {
          const isOpen = openIndex === index
          return (
            <div key={question} className="border-t border-g-border">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left text-base text-g-text"
              >
                <span>{question}</span>
                <ChevronDown
                  className={cn("h-5 w-5 shrink-0 text-g-text-2 transition-transform", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="pb-4 text-sm leading-[22px] text-g-text-2">{answers[index % answers.length]}</p>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-2 flex justify-end">
        <button type="button" className="text-xs text-g-muted hover:underline">
          Comentarios
        </button>
      </div>
    </section>
  )
}
