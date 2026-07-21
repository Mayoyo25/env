export default function CodeBlock({ filename, children }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)]">
      {filename ? (
        <div className="flex items-center gap-2 border-b border-[var(--color-border)] bg-[var(--color-panel-raised)] px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--color-danger)]/70" />
          <span className="h-2 w-2 rounded-full bg-[var(--color-warning)]/70" />
          <span className="h-2 w-2 rounded-full bg-[var(--color-public)]/70" />
          <span className="ml-2 font-mono text-[11px] text-[var(--color-ink-muted)]">
            {filename}
          </span>
        </div>
      ) : null}
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code className="font-mono text-[var(--color-ink)]/90">{children}</code>
      </pre>
    </div>
  )
}
