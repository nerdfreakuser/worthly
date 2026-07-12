import { useEffect, useRef } from "react"
import clsx from "clsx"

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

type AdFormat = "banner" | "inarticle" | "sidebar"

const SLOT_ENV: Record<AdFormat, string | undefined> = {
  banner: import.meta.env.VITE_ADSENSE_SLOT_BANNER,
  inarticle: import.meta.env.VITE_ADSENSE_SLOT_INARTICLE,
  sidebar: import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR,
}

interface AdSlotProps {
  format?: AdFormat
  className?: string
  label?: string
}

/**
 * AdSense-ready slot. Renders live ads when VITE_ADSENSE_CLIENT + slot IDs
 * are set; otherwise shows a clearly labeled placeholder (never clickable bait).
 * Meets AdSense policy: ads distinguished from content, no encouragement to click.
 */
export function AdSlot({
  format = "banner",
  className,
  label = "Advertisement",
}: AdSlotProps) {
  const client = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined
  const slot = SLOT_ENV[format]
  const live = Boolean(client && slot && !client.includes("XXXX"))
  const pushed = useRef(false)

  useEffect(() => {
    if (!live || pushed.current) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      pushed.current = true
    } catch {
      // Ad blocker or script not loaded
    }
  }, [live])

  if (live) {
    return (
      <aside
        className={clsx("ad-slot w-full overflow-hidden", className)}
        aria-label={label}
      >
        <p className="mb-1 text-center text-[10px] uppercase tracking-[0.2em] text-mist/70">
          {label}
        </p>
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format={format === "sidebar" ? "vertical" : "auto"}
          data-full-width-responsive="true"
        />
      </aside>
    )
  }

  return (
    <aside
      className={clsx(
        "ad-slot flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-champagne/20 bg-ink-soft/40 px-4 py-6",
        format === "sidebar" && "min-h-[250px]",
        format === "banner" && "min-h-[90px]",
        format === "inarticle" && "min-h-[120px]",
        className,
      )}
      aria-label={`${label} placeholder`}
    >
      <span className="text-[10px] uppercase tracking-[0.25em] text-mist/60">
        {label}
      </span>
      <span className="mt-1 max-w-xs text-center text-xs text-mist/40">
        Ad slot ready — connect AdSense in env to go live
      </span>
    </aside>
  )
}
