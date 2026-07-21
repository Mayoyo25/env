import Link from 'next/link'
import { getAdjacentProblems } from '@/lib/problems'
import Badge from './Badge'

const RISK_COPY = {
  danger: { tone: 'danger', label: 'Danger pattern' },
  warning: { tone: 'warning', label: 'Handle with care' },
  info: { tone: 'info', label: 'Concept' },
  safe: { tone: 'public', label: 'Safe pattern' },
}

export default function ProblemShell({ slug, title, order, risk, concepts, learn, children }) {
  const { prev, next } = getAdjacentProblems(slug)
  const riskCopy = RISK_COPY[risk] || RISK_COPY.info

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[var(--color-ink-faint)]">
            {String(order).padStart(2, '0')} / 10
          </span>
          <Badge tone={riskCopy.tone}>{riskCopy.label}</Badge>
          {concepts?.map((c) => (
            <Badge key={c} tone="neutral">
              {c}
            </Badge>
          ))}
        </div>
        <h1 className="font-sans text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
          {title}
        </h1>
        {learn ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
            {learn}
          </p>
        ) : null}
      </div>

      {children}

      <div className="flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
        {prev ? (
          <Link
            href={`/problems/${prev.slug}`}
            className="group flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 transition hover:border-[var(--color-ink-muted)]"
          >
            <div className="font-mono text-[10px] uppercase tracking-wide text-[var(--color-ink-faint)]">
              ← Previous
            </div>
            <div className="mt-0.5 text-sm text-[var(--color-ink)]/90 group-hover:text-[var(--color-ink)]">
              {prev.title}
            </div>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-sm text-[var(--color-ink-muted)] transition hover:border-[var(--color-ink-muted)]"
          >
            ← Back to home
          </Link>
        )}
        {next ? (
          <Link
            href={`/problems/${next.slug}`}
            className="group flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-right transition hover:border-[var(--color-ink-muted)]"
          >
            <div className="font-mono text-[10px] uppercase tracking-wide text-[var(--color-ink-faint)]">
              Next →
            </div>
            <div className="mt-0.5 text-sm text-[var(--color-ink)]/90 group-hover:text-[var(--color-ink)]">
              {next.title}
            </div>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-right text-sm text-[var(--color-ink-muted)] transition hover:border-[var(--color-ink-muted)]"
          >
            Back to home →
          </Link>
        )}
      </div>
    </div>
  )
}
