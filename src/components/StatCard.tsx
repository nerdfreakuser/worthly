import clsx from "clsx"
import type { ReactNode } from "react"

interface StatCardProps {
  label: string
  value: string
  hint?: string
  accent?: "coral" | "teal" | "champagne" | "default"
  icon?: ReactNode
  large?: boolean
}

const accents = {
  coral: "from-coral/20 to-transparent border-coral/30",
  teal: "from-teal/20 to-transparent border-teal/30",
  champagne: "from-champagne/20 to-transparent border-champagne/30",
  default: "from-cream/5 to-transparent border-border",
}

export function StatCard({
  label,
  value,
  hint,
  accent = "default",
  icon,
  large,
}: StatCardProps) {
  return (
    <div
      className={clsx(
        "glass-card relative overflow-hidden bg-gradient-to-br p-5",
        accents[accent],
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
          {label}
        </p>
        {icon && <span className="text-mist/70">{icon}</span>}
      </div>
      <p
        className={clsx(
          "mt-2 font-display font-semibold tracking-tight text-cream",
          large ? "text-3xl sm:text-4xl" : "text-2xl",
        )}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </p>
      {hint && <p className="mt-2 text-sm leading-snug text-mist">{hint}</p>}
    </div>
  )
}
