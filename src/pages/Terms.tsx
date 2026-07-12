import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"

export function Terms() {
  return (
    <>
      <Seo
        title="Terms of Use — Worthly"
        description="Terms governing use of Worthly calculators, guides, and website."
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1
          className="font-display text-4xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Terms of Use
        </h1>
        <p className="mt-2 text-sm text-mist">Last updated: March 20, 2026</p>
        <div className="prose-worthly mt-8">
          <p>
            By using Worthly, you agree to these terms. If you do not agree, do
            not use the site.
          </p>

          <h2>Educational purpose only</h2>
          <p>
            All calculators, guides, and content are for educational and
            informational purposes. They are not financial, tax, legal, or
            investment advice. Results are estimates based on inputs you provide
            and simplified assumptions.
          </p>

          <h2>No guarantees</h2>
          <p>
            We do not guarantee accuracy, completeness, or fitness for a
            particular purpose. Tax rates, benefits, and employment situations
            vary widely. Always verify critical decisions with qualified
            professionals.
          </p>

          <h2>Acceptable use</h2>
          <ul>
            <li>Do not abuse, scrape aggressively, or overload the service</li>
            <li>Do not attempt to break security or inject malware</li>
            <li>Do not use the site for unlawful activity</li>
            <li>Do not misrepresent tool outputs as certified advice</li>
          </ul>

          <h2>Intellectual property</h2>
          <p>
            Site design, branding, original copy, and software are owned by
            Worthly or its licensors. You may not copy the product wholesale for
            commercial redistribution without permission.
          </p>

          <h2>Advertising</h2>
          <p>
            Third-party ads may appear on the site. We are not responsible for
            advertiser content or practices; review their policies separately.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, Worthly is not liable for
            indirect, incidental, or consequential damages arising from use of
            the site or reliance on estimates.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms. Continued use after changes constitutes
            acceptance of the revised terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <Link to="/contact">contact us</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
