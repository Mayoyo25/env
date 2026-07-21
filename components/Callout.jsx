const CONFIG = {
  info: { icon: 'ℹ', label: 'console.info', color: 'var(--color-info)' },
  warn: { icon: '⚠', label: 'console.warn', color: 'var(--color-warning)' },
  error: { icon: '✕', label: 'console.error', color: 'var(--color-danger)' },
  success: { icon: '✓', label: 'console.info', color: 'var(--color-public)' },
}

// kind accepts: info | warn | error | success
export default function Callout({ kind = 'info', title, children }) {
  const c = CONFIG[kind] || CONFIG.info
  return (
    <div
      className="rounded-lg border-l-4 bg-white/[0.03] px-4 py-3"
      style={{ borderColor: c.color }}
    >
      <div
        className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide"
        style={{ color: c.color }}
      >
        <span>{c.icon}</span>
        <span>{title || c.label}</span>
      </div>
      <div className="text-sm leading-relaxed text-[var(--color-ink)]/90">{children}</div>
    </div>
  )
}
