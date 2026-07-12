import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { guides } from "../data/guides"

export function GuidesIndex() {
  return (
    <>
      <Seo
        title="Money & Time Guides — Worthly"
        description="Practical guides on true hourly rates, subscription audits, freelance pricing, raise negotiation, and pricing life in hours."
      />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          Guides
        </p>
        <h1
          className="mt-2 font-display text-4xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Clarity you can read — then calculate
        </h1>
        <p className="mt-3 max-w-2xl text-mist">
          Long-form, original explainers that pair with Worthly tools. Written for
          humans first, search engines second.
        </p>

        <div className="mt-10 space-y-4">
          {guides.map((g) => (
            <Link
              key={g.slug}
              to={`/guides/${g.slug}`}
              className="glass-card block p-6 transition hover:border-champagne/35"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-mist">
                <span>{g.readMinutes} min read</span>
                <span aria-hidden>·</span>
                <span>{g.published}</span>
                {g.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-champagne/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h2
                className="mt-2 font-display text-2xl font-semibold text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {g.title}
              </h2>
              <p className="mt-2 max-w-3xl text-mist">{g.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
