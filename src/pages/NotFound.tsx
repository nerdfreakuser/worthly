import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"

export function NotFound() {
  return (
    <>
      <Seo title="Page not found — Worthly" description="This page does not exist." />
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <p className="font-mono text-sm text-champagne">404</p>
        <h1
          className="mt-2 font-display text-3xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          This page clocked out
        </h1>
        <p className="mt-3 text-mist">
          The link may be outdated. Try a tool or head home.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn-primary">
            Home
          </Link>
          <Link to="/tools" className="btn-secondary">
            Tools
          </Link>
        </div>
      </div>
    </>
  )
}
