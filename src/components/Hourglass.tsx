import { motion } from "framer-motion"
import { formatRate } from "../lib/calculations"

interface HourglassProps {
  trueHourly: number
  size?: "sm" | "md" | "lg"
  label?: string
}

export function Hourglass({
  trueHourly,
  size = "md",
  label = "Your true rate",
}: HourglassProps) {
  const dims = { sm: 88, md: 140, lg: 200 }[size]
  // Fill based on rate relative to a soft scale (higher rate = more "gold sand")
  const fill = Math.min(0.85, Math.max(0.15, trueHourly / 80))

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={dims}
        height={dims * 1.25}
        viewBox="0 0 100 125"
        className="drop-shadow-[0_8px_24px_rgba(212,165,116,0.2)]"
        aria-hidden
      >
        <defs>
          <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8c49a" />
            <stop offset="100%" stopColor="#d4a574" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(247,243,238,0.2)" />
            <stop offset="100%" stopColor="rgba(46,196,182,0.12)" />
          </linearGradient>
          <clipPath id="bulbTop">
            <path d="M22 18 H78 L55 58 H45 Z" />
          </clipPath>
          <clipPath id="bulbBottom">
            <path d="M45 67 H55 L78 107 H22 Z" />
          </clipPath>
        </defs>

        {/* Frame */}
        <rect x="18" y="10" width="64" height="8" rx="2" fill="#d4a574" opacity="0.9" />
        <rect x="18" y="107" width="64" height="8" rx="2" fill="#d4a574" opacity="0.9" />
        <path
          d="M22 18 H78 L55 58 H45 Z M45 67 H55 L78 107 H22 Z"
          fill="url(#glass)"
          stroke="#d4a574"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Top sand draining */}
        <motion.rect
          clipPath="url(#bulbTop)"
          x="22"
          fill="url(#sand)"
          opacity="0.85"
          initial={false}
          animate={{
            y: 18 + (1 - fill) * 40,
            height: fill * 40,
          }}
          transition={{ type: "spring", stiffness: 60, damping: 18 }}
        />

        {/* Bottom sand filling */}
        <motion.rect
          clipPath="url(#bulbBottom)"
          x="22"
          fill="url(#sand)"
          opacity="0.9"
          initial={false}
          animate={{
            y: 107 - fill * 40,
            height: fill * 40,
          }}
          transition={{ type: "spring", stiffness: 60, damping: 18 }}
        />

        {/* Falling stream */}
        <motion.rect
          x="48.5"
          width="3"
          fill="#e8c49a"
          opacity="0.7"
          animate={{ y: [58, 67], height: [9, 9], opacity: [0.3, 0.9, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        />
      </svg>

      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-champagne/80">
          {label}
        </p>
        <p
          className="font-display text-2xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {formatRate(trueHourly)}
          <span className="text-base font-normal text-mist">/hr</span>
        </p>
      </div>
    </div>
  )
}
