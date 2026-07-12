import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Globe2,
  ChevronRight,
} from "lucide-react"
import { Seo } from "../components/Seo"
import { Hourglass } from "../components/Hourglass"
import { tools } from "../data/tools"
import { guides } from "../data/guides"
import { useRate } from "../context/RateContext"
import { formatHours, moneyToHours } from "../lib/calculations"

const fade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
}

export function Home() {
  const { result } = useRate()
  const demoPurchaseHours = moneyToHours(299, result.trueHourly)

  return (
    <>
      <Seo
        title="Worthly — Price life in hours, not dollars"
        description="Free intelligent tools that convert every price into hours of your life. True hourly rate, subscription audits, freelance pricing, and more."
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8 lg:py-28">
          <motion.div
            {...fade}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
              <Sparkles className="h-3.5 w-3.5" />
              Free forever · Ad-supported · No account required
            </div>
            <h1
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-cream sm:text-5xl lg:text-[3.4rem]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Every price tag,{" "}
              <span className="bg-gradient-to-r from-champagne-bright via-coral to-teal bg-clip-text text-transparent">
                rewritten in hours
              </span>{" "}
              of your life.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
              Worthly is a playful, professional toolkit that computes what money
              actually costs you — after taxes, commute, and the quiet math nobody
              taught you. Set your rate once. Decide smarter forever.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/tools/true-hourly" className="btn-primary">
                Find my true hourly rate
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/tools" className="btn-secondary">
                Browse all tools
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
              {[
                { k: "6 tools", v: "Zero paywall" },
                { k: "Browser-first", v: "Private by default" },
                { k: "SEO guides", v: "Built to rank" },
              ].map((s) => (
                <div key={s.k}>
                  <dt
                    className="font-display text-lg font-semibold text-cream sm:text-xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.k}
                  </dt>
                  <dd className="text-xs text-mist sm:text-sm">{s.v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="glass-card relative mx-auto max-w-md overflow-hidden p-8 sm:p-10">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-coral/15 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-teal/15 blur-3xl" />
              <Hourglass trueHourly={result.trueHourly} size="lg" />
              <div className="relative mt-8 space-y-3">
                <p className="text-center text-sm text-mist">
                  Live demo · using{" "}
                  {result.trueHourly < 30 ? "sample" : "your"} rate
                </p>
                <div className="rounded-2xl border border-border bg-ink/50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-champagne">
                        That $299 headphones
                      </p>
                      <p
                        className="mt-1 font-display text-2xl font-semibold text-cream"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {formatHours(demoPurchaseHours)}
                      </p>
                    </div>
                    <Link
                      to="/tools/purchase-converter"
                      className="rounded-full bg-teal/15 px-3 py-1.5 text-xs font-semibold text-teal hover:bg-teal/25"
                    >
                      Convert any price
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools grid */}
      <section className="border-t border-border/60 bg-ink-soft/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
                The toolkit
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Intelligent, instant, addictive
              </h2>
              <p className="mt-2 max-w-xl text-mist">
                Six free calculators that share one brain: your true hourly rate.
                Change it once — every tool updates.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:underline"
            >
              View all tools <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool, i) => {
              const Icon = tool.icon
              const ring =
                tool.accent === "coral"
                  ? "group-hover:border-coral/40"
                  : tool.accent === "teal"
                    ? "group-hover:border-teal/40"
                    : "group-hover:border-champagne/40"
              const iconColor =
                tool.accent === "coral"
                  ? "text-coral bg-coral/10"
                  : tool.accent === "teal"
                    ? "text-teal bg-teal/10"
                    : "text-champagne bg-champagne/10"
              return (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={tool.path}
                    className={`group glass-card flex h-full flex-col p-6 transition ${ring}`}
                  >
                    <span
                      className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${iconColor}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3
                      className="font-display text-xl font-semibold text-cream"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {tool.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">
                      {tool.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-champagne group-hover:gap-2 transition-all">
                      Open tool <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            className="text-center font-display text-3xl font-semibold text-cream"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Built different on purpose
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-mist">
            Most finance calculators are sterile spreadsheets in a trench coat.
            Worthly is a modern decision layer — stylish enough to share, rigorous
            enough to trust.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "One rate, every decision",
                body: "Your profile lives in the browser and powers purchases, subs, raises, and freelance math automatically.",
              },
              {
                icon: Shield,
                title: "Privacy-first, AdSense-ready",
                body: "No account walls. Clear privacy policy, contact page, and labeled ad slots that meet Google publisher rules.",
              },
              {
                icon: Globe2,
                title: "Designed for search traffic",
                body: "High-intent tool pages plus long-form guides target the queries people type when money decisions get real.",
              },
            ].map((f) => (
              <div key={f.title} className="glass-card p-6">
                <f.icon className="h-6 w-6 text-teal" />
                <h3
                  className="mt-4 font-display text-lg font-semibold text-cream"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides teaser */}
      <section className="border-t border-border/60 bg-ink-soft/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
                Guides
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Depth that earns trust (and rankings)
              </h2>
            </div>
            <Link
              to="/guides"
              className="hidden text-sm font-semibold text-teal hover:underline sm:inline"
            >
              All guides
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {guides.slice(0, 3).map((g) => (
              <Link
                key={g.slug}
                to={`/guides/${g.slug}`}
                className="glass-card group p-6 transition hover:border-champagne/35"
              >
                <p className="text-xs text-mist">
                  {g.readMinutes} min read · {g.published}
                </p>
                <h3
                  className="mt-2 font-display text-lg font-semibold text-cream group-hover:text-champagne-bright"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {g.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-mist">
                  {g.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="glass-card relative overflow-hidden px-6 py-14 sm:px-12">
            <div className="absolute inset-0 bg-gradient-to-br from-coral/10 via-transparent to-teal/10" />
            <div className="relative">
              <h2
                className="font-display text-3xl font-semibold text-cream sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Know your number in under a minute
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-mist">
                No signup. No app install. Just the clearest picture of what your
                time is worth — then every decision gets easier.
              </p>
              <Link
                to="/tools/true-hourly"
                className="btn-primary mt-8 inline-flex"
              >
                Calculate true hourly rate
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
