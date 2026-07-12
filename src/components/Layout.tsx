import { useState } from "react"
import { Link, NavLink, Outlet } from "react-router-dom"
import { Menu, X, Hourglass } from "lucide-react"
import clsx from "clsx"
import { AdSlot } from "./AdSlot"
import { useRate } from "../context/RateContext"
import { formatRate } from "../lib/calculations"

const nav = [
  { to: "/tools", label: "Tools" },
  { to: "/guides", label: "Guides" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { result } = useRate()

  return (
    <div className="grain mesh-bg min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-champagne/30 to-coral/20 ring-1 ring-champagne/40 transition group-hover:ring-coral/50">
              <Hourglass className="h-4.5 w-4.5 text-champagne-bright" />
            </span>
            <span
              className="font-display text-xl font-semibold tracking-tight text-cream"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Worthly
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  clsx(
                    "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
                    isActive
                      ? "bg-cream/10 text-cream"
                      : "text-mist hover:bg-cream/5 hover:text-cream",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <div className="rounded-full border border-border bg-ink-soft/60 px-3 py-1 font-mono text-xs text-champagne">
              {formatRate(result.trueHourly)}
              <span className="text-mist">/hr</span>
            </div>
            <Link to="/tools/true-hourly" className="btn-primary !py-2 !text-sm">
              Start free
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-cream md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-border bg-ink/95 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    clsx(
                      "rounded-lg px-3 py-2.5 text-sm font-medium",
                      isActive ? "bg-cream/10 text-cream" : "text-mist",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/tools/true-hourly"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2"
              >
                Calculate your rate
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <AdSlot format="banner" />
      </div>

      <footer className="border-t border-border bg-ink-soft/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <Hourglass className="h-5 w-5 text-champagne" />
              <span
                className="font-display text-lg font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Worthly
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
              Free tools that translate money into hours of your life — so every
              spend, raise, and side hustle gets an honest price. Built for
              clarity, kept free by tasteful advertising.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-champagne">
              Product
            </p>
            <ul className="mt-3 space-y-2 text-sm text-mist">
              <li>
                <Link to="/tools" className="hover:text-cream">
                  All tools
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-cream">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cream">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-champagne">
              Legal
            </p>
            <ul className="mt-3 space-y-2 text-sm text-mist">
              <li>
                <Link to="/privacy" className="hover:text-cream">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-cream">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cream">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/60 py-5 text-center text-xs text-mist/70">
          © {new Date().getFullYear()} Worthly. Educational tools only — not
          financial advice. Estimates vary by tax situation.
        </div>
      </footer>
    </div>
  )
}
