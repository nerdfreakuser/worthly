import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"

export function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — Worthly"
        description="How Worthly collects, uses, and protects information. Includes cookies, analytics, and advertising disclosures."
      />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1
          className="font-display text-4xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-mist">Last updated: March 20, 2026</p>
        <div className="prose-worthly mt-8">
          <p>
            Worthly (&quot;we&quot;, &quot;us&quot;) operates this website to provide free
            educational calculators and guides about money and time. This policy
            explains what data we process and why.
          </p>

          <h2>Information we collect</h2>
          <h3>Tool inputs (local)</h3>
          <p>
            Calculator inputs (such as salary estimates and subscription lists)
            are stored in your browser&apos;s local storage so tools can share one
            true hourly rate. This data does not leave your device unless you
            deliberately submit a form or we add an optional share feature you
            choose to use.
          </p>
          <h3>Contact form</h3>
          <p>
            If you contact us, we collect your name, email address, and message.
            Messages are stored in Firebase Firestore when the backend is
            configured, or queued locally in demo mode.
          </p>
          <h3>Usage analytics</h3>
          <p>
            When Firebase Analytics is configured, we may collect anonymized
            usage events (pages viewed, tools opened, approximate region,
            device/browser type). This helps us improve the product.
          </p>
          <h3>Advertising</h3>
          <p>
            We use Google AdSense (or similar partners) to display ads. Google
            and its partners may use cookies and similar technologies to serve
            personalized or non-personalized ads based on your visits to this and
            other sites. You can learn more and opt out of personalized
            advertising at{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>{" "}
            and{" "}
            <a
              href="https://www.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>
            .
          </p>

          <h2>Cookies</h2>
          <p>
            Cookies may be set by us (for preferences) or by third parties
            (analytics, advertising). You can control cookies through your
            browser settings. Blocking cookies may limit some features or ad
            relevance.
          </p>

          <h2>How we use information</h2>
          <ul>
            <li>To provide and improve calculators and content</li>
            <li>To respond to contact messages</li>
            <li>To measure traffic and feature usefulness</li>
            <li>To display advertising that funds free access</li>
            <li>To maintain security and prevent abuse</li>
          </ul>

          <h2>Data retention</h2>
          <p>
            Local storage remains until you clear site data. Contact messages are
            retained as long as needed to respond and operate the service.
            Analytics retention follows the configured Firebase/Google settings.
          </p>

          <h2>Children</h2>
          <p>
            Worthly is not directed at children under 13. We do not knowingly
            collect personal information from children.
          </p>

          <h2>Your choices</h2>
          <ul>
            <li>Clear browser local storage to remove saved rates</li>
            <li>Use browser controls to block cookies or third-party scripts</li>
            <li>Contact us to request deletion of a message you sent</li>
          </ul>

          <h2>Contact</h2>
          <p>
            Privacy questions: use our <Link to="/contact">contact form</Link>.
          </p>
        </div>
      </div>
    </>
  )
}
