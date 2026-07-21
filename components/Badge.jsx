const STYLES = {
  public: 'text-[var(--color-public)] border-[var(--color-public)]/40 bg-[var(--color-public)]/10',
  danger: 'text-[var(--color-danger)] border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10',
  warning: 'text-[var(--color-warning)] border-[var(--color-warning)]/40 bg-[var(--color-warning)]/10',
  info: 'text-[var(--color-info)] border-[var(--color-info)]/40 bg-[var(--color-info)]/10',
  accent: 'text-[var(--color-accent)] border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10',
  neutral: 'text-[var(--color-ink-muted)] border-[var(--color-border)] bg-white/[0.03]',
}

// tone accepts: public | danger | warning | info | accent | neutral
export default function Badge({ tone = 'neutral', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-medium uppercase tracking-wide ${STYLES[tone] || STYLES.neutral}`}
    >
      {children}
    </span>
  )
}
