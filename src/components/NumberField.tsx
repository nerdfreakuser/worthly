interface NumberFieldProps {
  label: string
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
  step?: number
  suffix?: string
  prefix?: string
  hint?: string
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
  prefix,
  hint,
}: NumberFieldProps) {
  return (
    <label className="block">
      <span className="label-field">{label}</span>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-mist">
            {prefix}
          </span>
        )}
        <input
          type="number"
          className="input-field"
          style={{
            paddingLeft: prefix ? "1.75rem" : undefined,
            paddingRight: suffix ? "2.5rem" : undefined,
          }}
          value={Number.isFinite(value) ? value : 0}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const n = parseFloat(e.target.value)
            onChange(Number.isFinite(n) ? n : 0)
          }}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-sm text-mist">
            {suffix}
          </span>
        )}
      </div>
      {hint && <span className="mt-1 block text-xs text-mist/70">{hint}</span>}
    </label>
  )
}
