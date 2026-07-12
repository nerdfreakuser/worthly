import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Seo } from "../components/Seo"
import { tools } from "../data/tools"

export function ToolsIndex() {
  return (
    <>
      <Seo
        title="Free Money × Time Tools — Worthly"
        description="Browse Worthly's free calculators: true hourly rate, purchase converter, subscription audit, side hustle break-even, raise simulator, and freelance rate lab."
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          Toolkit
        </p>
        <h1
          className="mt-2 font-display text-4xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Free tools, serious math
        </h1>
        <p className="mt-3 max-w-2xl text-mist">
          Every tool is free, instant, and powered by your saved true hourly rate.
          Bookmark this page — these are the decisions people search for every day.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {tools.map((tool) => {
            const Icon = tool.icon
            return (
              <Link
                key={tool.id}
                to={tool.path}
                className="glass-card group flex gap-5 p-6 transition hover:border-champagne/35"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink-soft text-champagne ring-1 ring-border">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h2
                    className="font-display text-xl font-semibold text-cream"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {tool.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-mist">
                    {tool.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal">
                    Launch <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
