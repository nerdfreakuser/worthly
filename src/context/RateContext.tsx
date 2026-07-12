import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  calcTrueHourly,
  DEFAULT_TRUE_HOURLY_INPUT,
  type TrueHourlyInput,
  type TrueHourlyResult,
} from "../lib/calculations"

const STORAGE_KEY = "worthly_rate_profile_v1"

interface RateContextValue {
  input: TrueHourlyInput
  result: TrueHourlyResult
  setInput: (partial: Partial<TrueHourlyInput>) => void
  resetInput: () => void
  hasCustomized: boolean
}

const RateContext = createContext<RateContextValue | null>(null)

function loadStored(): TrueHourlyInput {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_TRUE_HOURLY_INPUT
    return { ...DEFAULT_TRUE_HOURLY_INPUT, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_TRUE_HOURLY_INPUT
  }
}

export function RateProvider({ children }: { children: ReactNode }) {
  const [input, setInputState] = useState<TrueHourlyInput>(DEFAULT_TRUE_HOURLY_INPUT)
  const [hasCustomized, setHasCustomized] = useState(false)

  useEffect(() => {
    const stored = loadStored()
    setInputState(stored)
    setHasCustomized(
      JSON.stringify(stored) !== JSON.stringify(DEFAULT_TRUE_HOURLY_INPUT),
    )
  }, [])

  const setInput = useCallback((partial: Partial<TrueHourlyInput>) => {
    setInputState((prev) => {
      const next = { ...prev, ...partial }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    setHasCustomized(true)
  }, [])

  const resetInput = useCallback(() => {
    setInputState(DEFAULT_TRUE_HOURLY_INPUT)
    localStorage.removeItem(STORAGE_KEY)
    setHasCustomized(false)
  }, [])

  const result = useMemo(() => calcTrueHourly(input), [input])

  const value = useMemo(
    () => ({ input, result, setInput, resetInput, hasCustomized }),
    [input, result, setInput, resetInput, hasCustomized],
  )

  return <RateContext.Provider value={value}>{children}</RateContext.Provider>
}

export function useRate() {
  const ctx = useContext(RateContext)
  if (!ctx) throw new Error("useRate must be used within RateProvider")
  return ctx
}
