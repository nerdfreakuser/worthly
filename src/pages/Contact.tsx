import { useState, type FormEvent } from "react"
import { Seo } from "../components/Seo"
import { submitContactMessage } from "../lib/firebase"

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  )
  const [error, setError] = useState("")

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus("sending")
    setError("")
    const res = await submitContactMessage({ name, email, message })
    if (res.ok) {
      setStatus("ok")
      setName("")
      setEmail("")
      setMessage("")
    } else {
      setStatus("error")
      setError(res.error || "Something went wrong")
    }
  }

  return (
    <>
      <Seo
        title="Contact Worthly"
        description="Contact the Worthly team for support, corrections, partnerships, or press."
      />
      <div className="mx-auto max-w-xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
          Contact
        </p>
        <h1
          className="mt-2 font-display text-4xl font-semibold text-cream"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Say hello
        </h1>
        <p className="mt-3 text-mist">
          Support, feedback, or business inquiries. We aim to respond within a few
          business days.
        </p>

        {status === "ok" ? (
          <div className="glass-card mt-8 border-teal/30 p-6 text-cream">
            <p className="font-semibold text-teal">Message sent</p>
            <p className="mt-2 text-sm text-mist">
              Thanks — we&apos;ll get back to you if a reply is needed.
            </p>
            <button
              type="button"
              className="btn-secondary mt-4"
              onClick={() => setStatus("idle")}
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="glass-card mt-8 space-y-4 p-6">
            <label className="block">
              <span className="label-field">Name</span>
              <input
                required
                className="input-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={120}
                autoComplete="name"
              />
            </label>
            <label className="block">
              <span className="label-field">Email</span>
              <input
                required
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={200}
                autoComplete="email"
              />
            </label>
            <label className="block">
              <span className="label-field">Message</span>
              <textarea
                required
                className="input-field min-h-[140px] resize-y"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={5000}
              />
            </label>
            {status === "error" && (
              <p className="text-sm text-coral">{error}</p>
            )}
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </>
  )
}
