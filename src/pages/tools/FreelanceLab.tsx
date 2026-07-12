import { useEffect, useMemo, useState } from "react"
import { Seo } from "../../components/Seo"
import { ToolShell } from "../../components/ToolShell"
import { NumberField } from "../../components/NumberField"
import { StatCard } from "../../components/StatCard"
import { getTool } from "../../data/tools"
import {
  calcFreelance,
  formatHours,
  formatMoney,
  formatRate,
} from "../../lib/calculations"
import { trackToolUse } from "../../lib/firebase"

const tool = getTool("freelance-lab")!

export function FreelanceLab() {
  const [desiredAnnual, setDesiredAnnual] = useState(80000)
  const [billablePercent, setBillablePercent] = useState(60)
  const [weeksOff, setWeeksOff] = useState(6)
  const [hoursPerWeek, setHoursPerWeek] = useState(35)
  const [expensesAnnual, setExpensesAnnual] = useState(12000)
  const [taxRatePercent, setTaxRatePercent] = useState(30)
  const [profitMarginPercent, setProfitMarginPercent] = useState(10)

  useEffect(() => {
    void trackToolUse("freelance-lab")
  }, [])

  const out = useMemo(
    () =>
      calcFreelance({
        desiredAnnual,
        billablePercent,
        weeksOff,
        hoursPerWeek,
        expensesAnnual,
        taxRatePercent,
        profitMarginPercent,
      }),
    [
      desiredAnnual,
      billablePercent,
      weeksOff,
      hoursPerWeek,
      expensesAnnual,
      taxRatePercent,
      profitMarginPercent,
    ],
  )

  return (
    <>
      <Seo
        title="Freelance Rate Calculator — Worthly"
        description="Reverse-engineer freelance hourly, day, and project rates from the lifestyle you want — not random market averages."
      />
      <ToolShell tool={tool}>
        <div className="glass-card grid gap-4 p-6 sm:grid-cols-2">
          <NumberField
            label="Desired take-home / year"
            value={desiredAnnual}
            onChange={setDesiredAnnual}
            prefix="$"
            step={1000}
          />
          <NumberField
            label="Business expenses / year"
            value={expensesAnnual}
            onChange={setExpensesAnnual}
            prefix="$"
            step={500}
          />
          <NumberField
            label="Billable % of work time"
            value={billablePercent}
            onChange={setBillablePercent}
            suffix="%"
            max={100}
            hint="Admin, sales, learning don't bill"
          />
          <NumberField
            label="Hours / week (working)"
            value={hoursPerWeek}
            onChange={setHoursPerWeek}
            max={80}
          />
          <NumberField
            label="Weeks off / year"
            value={weeksOff}
            onChange={setWeeksOff}
            max={20}
          />
          <NumberField
            label="Tax rate estimate"
            value={taxRatePercent}
            onChange={setTaxRatePercent}
            suffix="%"
            max={60}
          />
          <NumberField
            label="Profit / buffer margin"
            value={profitMarginPercent}
            onChange={setProfitMarginPercent}
            suffix="%"
            max={40}
            hint="Dry months, equipment, retirement"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Target hourly rate"
            value={formatRate(out.hourlyRate)}
            accent="coral"
            large
          />
          <StatCard
            label="Day rate (8h)"
            value={formatMoney(out.dayRate)}
            accent="teal"
          />
          <StatCard
            label="1-week project (40h)"
            value={formatMoney(out.projectRate40h)}
            accent="champagne"
          />
        </div>

        <div className="glass-card space-y-2 p-6 text-sm text-mist">
          <h2
            className="font-display text-xl font-semibold text-cream"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Under the hood
          </h2>
          <p>
            Work weeks: <strong className="text-cream">{out.workWeeks}</strong> ·
            Total hours:{" "}
            <strong className="text-cream">{formatHours(out.totalHours)}</strong> ·
            Billable hours:{" "}
            <strong className="text-cream">{formatHours(out.billableHours)}</strong>
          </p>
          <p>
            Revenue you need to book:{" "}
            <strong className="text-cream">{formatMoney(out.grossNeeded)}</strong>{" "}
            to fund take-home, expenses, taxes, and buffer.
          </p>
          <p className="text-xs text-mist/70">
            Package outcomes, not hours, when you quote clients — but never set
            packages below this floor.
          </p>
        </div>
      </ToolShell>
    </>
  )
}
