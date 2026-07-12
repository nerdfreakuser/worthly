import { type ReactNode } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Seo } from "../components/Seo"
import { AdSlot } from "../components/AdSlot"
import { getGuide } from "../data/guides"

/** Minimal markdown-ish renderer for our guide bodies */
function renderBody(body: string) {
  const lines = body.trim().split("\n")
  const nodes: ReactNode[] = []
  let listItems: string[] = []
  let key = 0

  const flushList = () => {
    if (listItems.length === 0) return
    nodes.push(
      <ul key={key++}>
        {listItems.map((item, i) => (
          <li
            key={i}
            dangerouslySetInnerHTML={{ __html: inlineFormat(item) }}
          />
        ))}
      </ul>,
    )
    listItems = []
  }

  for (const raw of lines) {
    const line = raw.trimEnd()
    const trimmed = line.trim()
    if (!trimmed) {
      flushList()
      continue
    }
    if (trimmed.startsWith("## ")) {
      flushList()
      nodes.push(<h2 key={key++}>{trimmed.slice(3)}</h2>)
      continue
    }
    if (trimmed.startsWith("### ")) {
      flushList()
      nodes.push(<h3 key={key++}>{trimmed.slice(4)}</h3>)
      continue
    }
    if (trimmed.startsWith("- ")) {
      listItems.push(trimmed.slice(2))
      continue
    }
    if (/^\d+\.\s/.test(trimmed)) {
      listItems.push(trimmed.replace(/^\d+\.\s/, ""))
      continue
    }
    flushList()
    nodes.push(
      <p key={key++} dangerouslySetInnerHTML={{ __html: inlineFormat(trimmed) }} />,
    )
  }
  flushList()
  return nodes
}

function inlineFormat(text: string): string {
  return text
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2">$1</a>',
    )
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
}

export function GuideArticle() {
  const { slug } = useParams()
  const guide = slug ? getGuide(slug) : undefined

  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl text-cream">Guide not found</h1>
        <Link to="/guides" className="mt-4 inline-block text-teal hover:underline">
          Back to guides
        </Link>
      </div>
    )
  }

  return (
    <>
      <Seo title={`${guide.title} — Worthly`} description={guide.description} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/guides"
          className="mb-6 inline-flex items-center gap-2 text-sm text-mist hover:text-cream"
        >
          <ArrowLeft className="h-4 w-4" />
          All guides
        </Link>
        <header className="mb-8">
          <p className="text-xs text-mist">
            {guide.readMinutes} min read · Updated {guide.published}
          </p>
          <h1
            className="mt-2 font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {guide.title}
          </h1>
          <p className="mt-3 text-lg text-mist">{guide.description}</p>
        </header>

        <AdSlot format="inarticle" className="mb-8" />

        <div className="prose-worthly">{renderBody(guide.body)}</div>

        <AdSlot format="inarticle" className="mt-10" />

        <div className="mt-12 glass-card p-6 text-center">
          <p className="font-display text-xl text-cream" style={{ fontFamily: "var(--font-display)" }}>
            Ready to run the numbers?
          </p>
          <Link to="/tools" className="btn-primary mt-4 inline-flex">
            Open free tools
          </Link>
        </div>
      </article>
    </>
  )
}
