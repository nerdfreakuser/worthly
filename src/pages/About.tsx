import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"

export function About() {
  return (
    <>
      <Seo
        title="About Worthly"
        description="Worthly helps people price decisions in hours of life — free tools, original guides, and a privacy-first approach funded by advertising."
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          About
        </p>
        <h1
          className="mt-2 font-display text-4xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Money is abstract. Hours aren&apos;t.
        </h1>
        <div className="prose-worthly mt-8">
          <p>
            Worthly exists because most personal-finance tools talk in dollars
            while humans experience life in time. A $40 dinner and a $40 software
            charge look identical on a statement — but only one of them might be
            worth half a morning of your life.
          </p>
          <p>
            We build free, beautiful calculators that reframe prices, raises,
            subscriptions, and freelance rates through your{" "}
            <strong>true hourly rate</strong> — the number left after taxes,
            commute, breaks, benefits, and work expenses.
          </p>
          <h2>How the site stays free</h2>
          <p>
            Worthly is supported by display advertising (Google AdSense once
            approved) and may later offer optional premium features. Core
            calculators remain free. Ads are clearly labeled and never designed
            to look like tool results.
          </p>
          <h2>What we are not</h2>
          <p>
            We are not a bank, advisor, tax preparer, or employer of financial
            professionals. Outputs are educational estimates. Tax situations,
            benefits, and local laws vary — verify important decisions with a
            qualified professional.
          </p>
          <h2>Privacy stance</h2>
          <p>
            Your rate profile is stored in your browser by default. Contact
            messages are stored in Firebase when configured. We don&apos;t require
            accounts to use tools. Read the full{" "}
            <Link to="/privacy">Privacy Policy</Link>.
          </p>
          <h2>Get in touch</h2>
          <p>
            Questions, corrections, partnership ideas —{" "}
            <Link to="/contact">contact us</Link>. We read every message.
          </p>
        </div>
      </div>
    </>
  )
}
