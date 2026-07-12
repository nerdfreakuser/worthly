import { useEffect } from "react"
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts"
import { RotateCcw } from "lucide-react"
import { Seo } from "../../components/Seo"
import { ToolShell } from "../../components/ToolShell"
import { NumberField } from "../../components/NumberField"
import { StatCard } from "../../components/StatCard"
import { Hourglass } from "../../components/Hourglass"
import { getTool } from "../../data/tools"
import { useRate } from "../../context/RateContext"
import {
  formatHours,
  formatMoney,
  formatRate,
} from "../../lib/calculations"
import { trackToolUse } from "../../lib/firebase"

const tool = getTool("true-hourly")!

export function TrueHourly() {
  const { input, setInput, result, resetInput } = useRate()

  useEffect(() => {
    void trackToolUse("true-hourly")
  }, [])

  const chartData = [
    { name: "Nominal", value: result.nominalHourly, fill: "#8b9bb4" },
    { name: "True rate", value: result.trueHourly, fill: "#ff6b4a" },
  ]

  return (
    <>
      <Seo
        title="True Hourly Rate Calculator — Worthly"
        description="Calculate your real hourly wage after taxes, commute, unpaid breaks, benefits, and work expenses. Free, private, instant."
      />
      <ToolShell
        tool={tool}
        sidebar={
          <div className="glass-card flex flex-col items-center p-6">
            <Hourglass trueHourly={result.trueHourly} size="md" />
            <p className="mt-4 text-center text-xs leading-relaxed text-mist">
              Saved automatically in this browser. Powers every other Worthly tool.
            </p>
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="True hourly rate"
            value={formatRate(result.trueHourly)}
            hint="What an hour of your life actually earns"
            accent="coral"
            large
          />
          <StatCard
            label="Nominal hourly"
            value={formatRate(result.nominalHourly)}
            hint="Salary ÷ scheduled hours only"
            accent="default"
          />
          <StatCard
            label="Life hours / year"
            value={formatHours(result.totalLifeHours)}
            hint={`Includes ${formatHours(result.hiddenHours)} hidden time`}
            accent="teal"
          />
        </div>

        <div className="glass-card mt-2 p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2
              className="font-display text-xl font-semibold text-cream"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your work profile
            </h2>
            <button
              type="button"
              onClick={resetInput}
              className="btn-secondary !py-1.5 !text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField
              label="Annual salary / income"
              value={input.annualSalary}
              onChange={(n) => setInput({ annualSalary: n })}
              prefix="$"
              step={1000}
            />
            <NumberField
              label="Tax rate (estimate)"
              value={input.taxRatePercent}
              onChange={(n) => setInput({ taxRatePercent: n })}
              suffix="%"
              max={60}
              step={0.5}
              hint="Combined federal + state + FICA ballpark"
            />
            <NumberField
              label="Hours per week"
              value={input.hoursPerWeek}
              onChange={(n) => setInput({ hoursPerWeek: n })}
              max={100}
            />
            <NumberField
              label="Weeks worked per year"
              value={input.weeksPerYear}
              onChange={(n) => setInput({ weeksPerYear: n })}
              max={52}
              hint="Exclude unpaid vacation"
            />
            <NumberField
              label="Commute (minutes / day)"
              value={input.commuteMinutesPerDay}
              onChange={(n) => setInput({ commuteMinutesPerDay: n })}
              hint="Round trip"
            />
            <NumberField
              label="Unpaid break (min / day)"
              value={input.unpaidBreakMinutesPerDay}
              onChange={(n) => setInput({ unpaidBreakMinutesPerDay: n })}
            />
            <NumberField
              label="Work days / week"
              value={input.workDaysPerWeek}
              onChange={(n) => setInput({ workDaysPerWeek: n })}
              max={7}
            />
            <NumberField
              label="Benefits value / year"
              value={input.benefitsValueAnnual}
              onChange={(n) => setInput({ benefitsValueAnnual: n })}
              prefix="$"
              step={500}
              hint="Health subsidy, 401k match, etc."
            />
            <NumberField
              label="Work expenses / year"
              value={input.workExpensesAnnual}
              onChange={(n) => setInput({ workExpensesAnnual: n })}
              prefix="$"
              step={100}
              hint="Commute costs, gear, clothes"
            />
          </div>
        </div>

        <div className="glass-card p-6">
          <h2
            className="mb-4 font-display text-xl font-semibold text-cream"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Nominal vs true
          </h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={48}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#8b9bb4", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#8b9bb4", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  cursor={{ fill: "rgba(247,243,238,0.04)" }}
                  contentStyle={{
                    background: "#162436",
                    border: "1px solid rgba(212,165,116,0.25)",
                    borderRadius: 12,
                    color: "#f7f3ee",
                  }}
                  formatter={(value) => [
                    formatRate(Number(value ?? 0)),
                    "Rate",
                  ]}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-sm text-mist">
            Net annual value of work:{" "}
            <strong className="text-cream">{formatMoney(result.netAnnual)}</strong>
            . That&apos;s what remains after estimated taxes, plus benefits, minus
            work expenses — divided across every life-hour work claims.
          </p>
        </div>
      </ToolShell>
    </>
  )
}
