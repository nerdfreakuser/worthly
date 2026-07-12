import { useEffect, useMemo, useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Seo } from "../../components/Seo"
import { ToolShell } from "../../components/ToolShell"
import { StatCard } from "../../components/StatCard"
import { getTool } from "../../data/tools"
import { useRate } from "../../context/RateContext"
import {
  formatHours,
  formatMoney,
  subscriptionHours,
  type Subscription,
} from "../../lib/calculations"
import { trackToolUse } from "../../lib/firebase"

const tool = getTool("subscription-drain")!

const DEFAULTS: Subscription[] = [
  { id: "1", name: "Streaming bundle", monthlyCost: 22 },
  { id: "2", name: "Music", monthlyCost: 11.99 },
  { id: "3", name: "Cloud storage", monthlyCost: 9.99 },
  { id: "4", name: "Gym", monthlyCost: 45 },
  { id: "5", name: "Software / AI", monthlyCost: 20 },
]

export function SubscriptionDrain() {
  const { result } = useRate()
  const [subs, setSubs] = useState<Subscription[]>(DEFAULTS)

  useEffect(() => {
    void trackToolUse("subscription-drain")
  }, [])

  const summary = useMemo(
    () => subscriptionHours(subs, result.trueHourly),
    [subs, result.trueHourly],
  )

  const ranked = useMemo(
    () =>
      [...subs]
        .map((s) => ({
          ...s,
          annual: s.monthlyCost * 12,
          hours: (s.monthlyCost * 12) / Math.max(result.trueHourly, 0.01),
        }))
        .sort((a, b) => b.hours - a.hours),
    [subs, result.trueHourly],
  )

  function update(id: string, patch: Partial<Subscription>) {
    setSubs((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  function remove(id: string) {
    setSubs((prev) => prev.filter((s) => s.id !== id))
  }

  function add() {
    setSubs((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: "New subscription",
        monthlyCost: 9.99,
      },
    ])
  }

  return (
    <>
      <Seo
        title="Subscription Cost Calculator in Hours — Worthly"
        description="Audit every subscription as hours of your life per year. Spot silent drains and reclaim your time-wealth."
      />
      <ToolShell tool={tool}>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Annual burn"
            value={formatMoney(summary.annual)}
            accent="coral"
            large
          />
          <StatCard
            label="Hours / year"
            value={formatHours(summary.hoursPerYear)}
            hint="Labor time these charges represent"
            accent="champagne"
          />
          <StatCard
            label="Hours / month"
            value={formatHours(summary.hoursPerMonth)}
            accent="teal"
          />
        </div>

        <div className="glass-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2
              className="font-display text-xl font-semibold text-cream"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your stack
            </h2>
            <button type="button" onClick={add} className="btn-secondary !py-1.5 !text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          <div className="space-y-3">
            {subs.map((s) => (
              <div
                key={s.id}
                className="grid gap-3 rounded-xl border border-border/80 bg-ink/40 p-3 sm:grid-cols-[1fr_140px_auto] sm:items-center"
              >
                <input
                  className="input-field"
                  value={s.name}
                  onChange={(e) => update(s.id, { name: e.target.value })}
                />
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-mist">
                    $
                  </span>
                  <input
                    type="number"
                    className="input-field pl-7"
                    value={s.monthlyCost}
                    min={0}
                    step={0.01}
                    onChange={(e) =>
                      update(s.id, {
                        monthlyCost: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-mist">
                    /mo
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => remove(s.id)}
                  className="rounded-lg p-2 text-mist hover:bg-coral/10 hover:text-coral"
                  aria-label={`Remove ${s.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2
            className="mb-4 font-display text-xl font-semibold text-cream"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ranked by life-hours
          </h2>
          <ul className="space-y-3">
            {ranked.map((s, i) => (
              <li key={s.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-cream">
                    <span className="mr-2 font-mono text-mist">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.name}
                  </span>
                  <span className="font-mono text-champagne">
                    {formatHours(s.hours)}/yr
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-ink-muted/50">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-coral to-champagne"
                    style={{
                      width: `${Math.min(100, (s.hours / Math.max(ranked[0]?.hours || 1, 1)) * 100)}%`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </ToolShell>
    </>
  )
}
