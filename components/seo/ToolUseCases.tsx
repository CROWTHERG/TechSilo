import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getUseCasesForTool } from '@/lib/seo/tool-use-cases'

interface ToolUseCasesProps {
  toolSlug: string
}

export function ToolUseCases({ toolSlug }: ToolUseCasesProps) {
  const useCases = getUseCasesForTool(toolSlug)
  if (!useCases.length) return null

  return (
    <section className="mt-20">
      <div className="max-w-3xl mb-8">
        <h2 className="text-3xl font-bold">Use cases for this tool</h2>
        <p className="text-silo-400 mt-3">
          Practical guides that match real search intent and show how to solve a common problem with this tool.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {useCases.map((useCase) => (
          <Link
            key={useCase.path}
            href={useCase.path}
            className="group glass rounded-xl p-6 hover:bg-white/10 transition-colors"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">Use case</p>
            <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-accent transition-colors">
              {useCase.title}
            </h3>
            <p className="text-sm text-silo-400 line-clamp-4">{useCase.description}</p>
            <span className="inline-flex items-center gap-1 text-xs text-accent mt-5">
              Read guide <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
