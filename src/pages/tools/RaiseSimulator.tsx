import { useEffect, useMemo, useState } from "react"
import { Seo } from "../../components/Seo"
import { ToolShell } from "../../components/ToolShell"
import { NumberField } from "../../components/NumberField"
import { StatCard } from "../../components/StatCard"
import { getTool } from "../../data/tools"
import { useRate } from "../../context/RateContext"
import {
  calcRaise,
  formatHours,
  formatMoney,
} from "../../lib/calculations"
import { trackToolUse } from "../../lib/firebase"

const tool = getTool("raise-simulator")!

export function RaiseSimulator() {
  const { input, result } = useRate()
  const [salary, setSalary] = useState(input.annualSalary)
  const [raisePercent, setRaisePercent] = useState(8)
  const [taxRate, setTaxRate] = useState(input.taxRatePercent)

  useEffect(() => {
    setSalary(input.annualSalary)
    setTaxRate(input.taxRatePercent)
  }, [input.annualSalary, input.taxRatePercent])

  useEffect(() => {
    void trackToolUse("raise-simulator")
  }, [])

  const out = useMemo(
    () =>
      calcRaise({
        currentSalary: salary,
        raisePercent,
        taxRatePercent: taxRate,
        trueHourly: result.trueHourly,
      }),
    [salary, raisePercent, taxRate, result.trueHourly],
  )

  return (
    <>
      <Seo
        title="Raise Impact Calculator — Worthly"
        description="Translate a salary raise into take-home cash, hours of life gained, and real-world luxuries it actually buys."
      />
      <ToolShell tool={tool}>
        <div className="glass-card grid gap-4 p-6 sm:grid-cols-3">
          <NumberField
            label="Current salary"
            value={salary}
            onChange={setSalary}
            prefix="$"
            step={1000}
          />
          <NumberField
            label="Raise percent"
            value={raisePercent}
            onChange={setRaisePercent}
            suffix="%"
            step={0.5}
            max={100}
          />
          <NumberField
            label="Marginal tax rate"
            value={taxRate}
            onChange={setTaxRate}
            suffix="%"
            step={0.5}
            max={60}
          />
        </div>

        <div className="mb-2">
          <label className="label-field">Quick presets</label>
          <div className="flex flex-wrap gap-2">
            {[3, 5, 8, 10, 15, 20].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setRaisePercent(p)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  raisePercent === p
                    ? "border-coral/50 bg-coral/15 text-coral"
                    : "border-border text-mist hover:text-cream"
                }`}
              >
                {p}%
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="New salary"
            value={formatMoney(out.newSalary)}
            hint={`+${formatMoney(out.raiseAmount)} gross`}
            accent="champagne"
            large
          />
          <StatCard
            label="Take-home raise / year"
            value={formatMoney(out.takeHomeRaise)}
            hint={`${formatMoney(out.monthlyExtra)}/month extra`}
            accent="teal"
          />
          <StatCard
            label="Hours of life gained"
            value={formatHours(out.hoursOfLifeGained)}
            hint="Extra take-home ÷ your true hourly"
            accent="coral"
          />
        </div>

        <div className="glass-card p-6">
          <h2
            className="font-display text-xl font-semibold text-cream"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What it actually buys
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            <li className="rounded-xl border border-border bg-ink/40 p-4">
              <p className="text-xs uppercase tracking-wider text-mist">
                Specialty coffees / mo
              </p>
              <p
                className="mt-1 font-display text-2xl font-semibold text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {Math.round(out.coffeeEquivalent)}
              </p>
            </li>
            <li className="rounded-xl border border-border bg-ink/40 p-4">
              <p className="text-xs uppercase tracking-wider text-mist">
                Nice dinners / mo
              </p>
              <p
                className="mt-1 font-display text-2xl font-semibold text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {out.dinnerEquivalent.toFixed(1)}
              </p>
            </li>
            <li className="rounded-xl border border-border bg-ink/40 p-4">
              <p className="text-xs uppercase tracking-wider text-mist">
                Vacation days of freedom
              </p>
              <p
                className="mt-1 font-display text-2xl font-semibold text-cream"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {out.vacationDaysBought.toFixed(1)}
              </p>
            </li>
          </ul>
        </div>
      </ToolShell>
    </>
  )
}
