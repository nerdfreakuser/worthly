import { Link } from "react-router-dom"
import { ArrowLeft, Sparkles } from "lucide-react"
import type { ReactNode } from "react"
import { AdSlot } from "./AdSlot"
import { useRate } from "../context/RateContext"
import { formatRate } from "../lib/calculations"
import type { ToolMeta } from "../data/tools"

interface ToolShellProps {
  tool: ToolMeta
  children: ReactNode
  sidebar?: ReactNode
}

export function ToolShell({ tool, children, sidebar }: ToolShellProps) {
  const { result, hasCustomized } = useRate()
  const Icon = tool.icon

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/tools"
        className="mb-6 inline-flex items-center gap-2 text-sm text-mist transition hover:text-cream"
      >
        <ArrowLeft className="h-4 w-4" />
        All tools
      </Link>

      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-champagne/25 bg-champagne/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-champagne">
            <Icon className="h-3.5 w-3.5" />
            Free tool
          </div>
          <h1
            className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {tool.title}
          </h1>
          <p className="mt-2 max-w-2xl text-mist">{tool.description}</p>
        </div>

        <div className="glass-card flex items-center gap-3 px-4 py-3">
          <Sparkles className="h-4 w-4 text-teal" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-mist">
              {hasCustomized ? "Your saved rate" : "Demo rate — customize it"}
            </p>
            <p className="font-mono text-sm text-cream">
              {formatRate(result.trueHourly)}
              <span className="text-mist">/hr true</span>
            </p>
          </div>
          <Link
            to="/tools/true-hourly"
            className="ml-2 text-xs font-semibold text-teal hover:underline"
          >
            Edit
          </Link>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-6">
          {children}
          <AdSlot format="inarticle" className="mt-8" />
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {sidebar}
          <AdSlot format="sidebar" />
          <div className="glass-card p-4 text-sm text-mist">
            <p className="font-semibold text-cream">How Worthly makes money</p>
            <p className="mt-2 leading-relaxed">
              Tools are free forever. Display ads help keep the lights on — never
              paywalls on calculators. Your inputs stay in your browser unless you
              contact us.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
