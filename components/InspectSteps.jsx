export default function InspectSteps({ steps }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-info)]">
          Verify it yourself
        </span>
      </div>
      <ol className="divide-y divide-[var(--color-border-soft)]">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 px-4 py-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-info)]/10 font-mono text-[11px] text-[var(--color-info)]">
              {i + 1}
            </span>
            <div className="text-sm leading-relaxed text-[var(--color-ink)]/90">{step}</div>
          </li>
        ))}
      </ol>
    </div>
  )
}
