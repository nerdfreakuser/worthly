import { useEffect, useMemo, useState } from "react"
import { Seo } from "../../components/Seo"
import { ToolShell } from "../../components/ToolShell"
import { NumberField } from "../../components/NumberField"
import { StatCard } from "../../components/StatCard"
import { getTool } from "../../data/tools"
import { useRate } from "../../context/RateContext"
import {
  calcSideHustle,
  formatHours,
  formatMoney,
  formatRate,
} from "../../lib/calculations"
import { trackToolUse } from "../../lib/firebase"

const tool = getTool("side-hustle")!

export function SideHustle() {
  const { result } = useRate()
  const [startupCost, setStartupCost] = useState(1500)
  const [monthlyExpenses, setMonthlyExpenses] = useState(120)
  const [monthlyRevenue, setMonthlyRevenue] = useState(800)
  const [hoursPerWeek, setHoursPerWeek] = useState(10)

  useEffect(() => {
    void trackToolUse("side-hustle")
  }, [])

  const out = useMemo(
    () =>
      calcSideHustle({
        startupCost,
        monthlyExpenses,
        monthlyRevenue,
        hoursPerWeek,
        trueHourly: result.trueHourly,
      }),
    [startupCost, monthlyExpenses, monthlyRevenue, hoursPerWeek, result.trueHourly],
  )

  const breakEvenLabel = Number.isFinite(out.breakEvenMonths)
    ? `${out.breakEvenMonths.toFixed(1)} months`
    : "Never (losing money)"

  return (
    <>
      <Seo
        title="Side Hustle Break-Even Calculator — Worthly"
        description="See when your side hustle pays for itself — including the opportunity cost of hours you could have sold or rested."
      />
      <ToolShell tool={tool}>
        <div className="glass-card grid gap-4 p-6 sm:grid-cols-2">
          <NumberField
            label="Startup cost"
            value={startupCost}
            onChange={setStartupCost}
            prefix="$"
            step={50}
          />
          <NumberField
            label="Monthly expenses"
            value={monthlyExpenses}
            onChange={setMonthlyExpenses}
            prefix="$"
          />
          <NumberField
            label="Monthly revenue"
            value={monthlyRevenue}
            onChange={setMonthlyRevenue}
            prefix="$"
          />
          <NumberField
            label="Hours per week"
            value={hoursPerWeek}
            onChange={setHoursPerWeek}
            max={80}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Monthly profit"
            value={formatMoney(out.profit)}
            accent={out.profit > 0 ? "teal" : "coral"}
            large
          />
          <StatCard
            label="Break-even"
            value={breakEvenLabel}
            hint="Time to recover startup cost from profits"
            accent="champagne"
          />
          <StatCard
            label="Effective hourly"
            value={formatRate(out.effectiveHourly)}
            hint={
              out.vsJob >= 0
                ? `${formatRate(out.vsJob)} above your job rate`
                : `${formatRate(Math.abs(out.vsJob))} below your job rate`
            }
            accent="coral"
          />
        </div>

        <div className="glass-card space-y-3 p-6 text-sm text-mist">
          <h2
            className="font-display text-xl font-semibold text-cream"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Opportunity cost check
          </h2>
          <p>
            You invest{" "}
            <strong className="text-cream">
              {formatHours(out.opportunityCostHours)}
            </strong>{" "}
            per year. At your true job rate, those hours are worth{" "}
            <strong className="text-cream">
              {formatMoney(out.opportunityCostMoney)}
            </strong>
            .
          </p>
          <p>
            Annual side-hustle profit:{" "}
            <strong className="text-cream">{formatMoney(out.annualProfit)}</strong>.
            Net vs simply “selling” those hours at your job rate:{" "}
            <strong
              className={out.netVsJobAnnual >= 0 ? "text-teal" : "text-coral"}
            >
              {formatMoney(out.netVsJobAnnual)}
            </strong>
            .
          </p>
          <p className="text-xs text-mist/70">
            Note: joy, skills, and optionality aren&apos;t in the spreadsheet — but
            cash math should still be honest.
          </p>
        </div>
      </ToolShell>
    </>
  )
}
