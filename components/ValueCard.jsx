import Badge from './Badge'

// value: the resolved value (string | undefined)
// tone: badge tone
// tag: badge label, e.g. "PUBLIC" or "SERVER-ONLY"
export default function ValueCard({ name, value, tone = 'neutral', tag, note }) {
  const isUndefined = value === undefined || value === null || value === ''
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <code className="font-mono text-[13px] text-[var(--color-ink-muted)]">{name}</code>
        {tag ? <Badge tone={tone}>{tag}</Badge> : null}
      </div>
      <div
        className={`break-all rounded-md border border-dashed px-3 py-2 font-mono text-[13px] ${
          isUndefined
            ? 'border-[var(--color-border)] text-[var(--color-ink-faint)]'
            : 'border-[var(--color-border)] text-[var(--color-ink)]'
        }`}
      >
        {isUndefined ? 'undefined' : String(value)}
      </div>
      {note ? <p className="mt-2 text-xs text-[var(--color-ink-muted)]">{note}</p> : null}
    </div>
  )
}
