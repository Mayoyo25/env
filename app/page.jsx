import Link from 'next/link'
import { problems } from '@/lib/problems'
import Badge from '@/components/Badge'
import ValueCard from '@/components/ValueCard'
import Callout from '@/components/Callout'
import { mask } from '@/lib/format'

const RISK_TONE = { danger: 'danger', warning: 'warning', info: 'info', safe: 'public' }
const RISK_LABEL = { danger: 'Danger', warning: 'Caution', info: 'Concept', safe: 'Safe' }

export default function HomePage() {
  return (
    <div className="space-y-14">
      <section>
        <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[var(--color-ink-faint)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-public)]" />
          Next.js 16 · App Router · JavaScript
        </div>
        <h1 className="max-w-3xl font-sans text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
          Your <span className="text-[var(--color-public)]">.env</span> file doesn&apos;t keep
          secrets. <span className="text-[var(--color-ink-muted)]">Where the code runs does.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
          Ten small, deliberately broken (and fixed) Next.js routes that show exactly how
          environment variables move between your server, your build, and the browser —
          and how to check, yourself, what actually ended up in front of a visitor.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/problems/01-public-vs-secret"
            className="rounded-lg bg-[var(--color-public)] px-5 py-2.5 font-mono text-sm font-medium text-[#08130f] transition hover:brightness-110"
          >
            Start with problem 01 →
          </Link>
          <a
            href="#legend"
            className="rounded-lg border border-[var(--color-border)] px-5 py-2.5 font-mono text-sm text-[var(--color-ink-muted)] transition hover:border-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
          >
            Read the legend
          </a>
        </div>
      </section>

      {/* Live proof, right on the homepage */}
      <section className="grid gap-4 sm:grid-cols-2">
        <ValueCard
          name="NEXT_PUBLIC_SITE_NAME"
          value={process.env.NEXT_PUBLIC_SITE_NAME}
          tag="Public"
          tone="public"
          note="Rendered by a Server Component, but safe: it was always meant to reach the browser. Inspect this page's source — you'll find it in the HTML and in the JS bundle."
        />
        <ValueCard
          name="DATABASE_URL"
          value={mask(process.env.DATABASE_URL)}
          tag="Server-only · masked"
          tone="danger"
          note="This Server Component CAN read the full value — but we're deliberately only printing a masked preview. Problem 01 shows what happens the moment you print the real thing into HTML."
        />
      </section>

      <section id="legend">
        <h2 className="mb-4 font-sans text-lg font-semibold text-[var(--color-ink)]">
          Legend
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <LegendCard tone="public" label="Public" desc="Intentionally shipped to every visitor's browser." />
          <LegendCard tone="info" label="Concept" desc="Background you need before the danger cases make sense." />
          <LegendCard tone="warning" label="Caution" desc="Works, but has sharp edges (limits, freshness, scope)." />
          <LegendCard tone="danger" label="Danger" desc="A pattern that leaks or can easily leak a secret." />
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-sans text-lg font-semibold text-[var(--color-ink)]">
            The ten problems
          </h2>
          <span className="font-mono text-xs text-[var(--color-ink-faint)]">
            each has notes, a live demo, and a self-check
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {problems.map((p) => (
            <Link
              key={p.slug}
              href={`/problems/${p.slug}`}
              className="group rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-5 transition hover:border-[var(--color-ink-muted)]"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--color-ink-faint)]">
                  {String(p.order).padStart(2, '0')}
                </span>
                <Badge tone={RISK_TONE[p.risk]}>{RISK_LABEL[p.risk]}</Badge>
              </div>
              <h3 className="font-sans text-base font-medium text-[var(--color-ink)] group-hover:text-[var(--color-public)]">
                {p.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {p.short}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Callout kind="warn" title="Before you deploy this yourself">
        Every &quot;secret&quot; in this repo is a fake demo value (see{' '}
        <code className="font-mono">.env.local.example</code>). The project also ships a real
        automated check — <code className="font-mono">npm run verify</code> — that builds
        the app and greps the client bundle for a marker string, so you can confirm nothing
        server-only made it into <code className="font-mono">.next/static</code> before you ever
        push to Vercel.
      </Callout>
    </div>
  )
}

function LegendCard({ tone, label, desc }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <Badge tone={tone}>{label}</Badge>
      <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">{desc}</p>
    </div>
  )
}
