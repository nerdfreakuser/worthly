import { useEffect, useMemo, useState } from "react"
import { Seo } from "../../components/Seo"
import { ToolShell } from "../../components/ToolShell"
import { NumberField } from "../../components/NumberField"
import { StatCard } from "../../components/StatCard"
import { getTool } from "../../data/tools"
import { useRate } from "../../context/RateContext"
import {
  formatHours,
  formatMoney,
  moneyToHours,
} from "../../lib/calculations"
import { trackToolUse } from "../../lib/firebase"

const tool = getTool("purchase-converter")!

const PRESETS = [
  { label: "Coffee", amount: 5.5 },
  { label: "Dinner out", amount: 45 },
  { label: "Headphones", amount: 299 },
  { label: "Phone", amount: 999 },
  { label: "Weekend trip", amount: 800 },
  { label: "Used car", amount: 12000 },
]

export function PurchaseConverter() {
  const { result } = useRate()
  const [amount, setAmount] = useState(149)
  const [name, setName] = useState("Wireless earbuds")

  useEffect(() => {
    void trackToolUse("purchase-converter")
  }, [])

  const hours = useMemo(
    () => moneyToHours(amount, result.trueHourly),
    [amount, result.trueHourly],
  )

  const verdict =
    hours < 1
      ? { tone: "teal" as const, text: "Impulse-friendly — under an hour of life." }
      : hours < 4
        ? { tone: "champagne" as const, text: "Sleep on it. Worth a one-night pause." }
        : hours < 16
          ? { tone: "coral" as const, text: "Serious spend. Compare alternatives." }
          : {
              tone: "coral" as const,
              text: "Major life-hours. Full budget conversation recommended.",
            }

  return (
    <>
      <Seo
        title="Purchase to Hours Calculator — Worthly"
        description="Convert any price into hours of your life using your true hourly rate. Decide if a purchase is worth your time."
      />
      <ToolShell tool={tool}>
        <div className="glass-card p-6">
          <label className="block">
            <span className="label-field">What are you buying?</span>
            <input
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Item name"
            />
          </label>
          <div className="mt-4">
            <NumberField
              label="Price"
              value={amount}
              onChange={setAmount}
              prefix="$"
              step={1}
              min={0}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setAmount(p.amount)
                  setName(p.label)
                }}
                className="rounded-full border border-border bg-ink/40 px-3 py-1.5 text-xs font-medium text-mist transition hover:border-champagne/40 hover:text-cream"
              >
                {p.label} · {formatMoney(p.amount)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard
            label={`${name || "This"} costs`}
            value={formatHours(hours)}
            hint={`at ${formatMoney(result.trueHourly)}/hr true rate`}
            accent="coral"
            large
          />
          <StatCard
            label="Work days equivalent"
            value={(hours / 8).toFixed(1)}
            hint="Assuming 8-hour work days"
            accent="teal"
          />
        </div>

        <div
          className={`glass-card border p-5 ${
            verdict.tone === "teal"
              ? "border-teal/30 from-teal/10"
              : verdict.tone === "champagne"
                ? "border-champagne/30 from-champagne/10"
                : "border-coral/30 from-coral/10"
          } bg-gradient-to-br to-transparent`}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-champagne">
            Worthly verdict
          </p>
          <p className="mt-2 text-lg text-cream">{verdict.text}</p>
          <p className="mt-2 text-sm text-mist">
            You would need to work{" "}
            <strong className="text-cream">{formatHours(hours)}</strong> to fund{" "}
            <strong className="text-cream">{name || "this purchase"}</strong> (
            {formatMoney(amount)}).
          </p>
        </div>
      </ToolShell>
    </>
  )
}
