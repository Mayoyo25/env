import Link from 'next/link'

export default function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-public)]/70" />
        </div>
        <div className="ml-1 hidden items-center gap-1 rounded-md border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-1 font-mono text-xs text-[var(--color-ink-muted)] sm:flex">
          <span className="text-[var(--color-public)]">https://</span>
          <span>env-inspector-zeta.vercel.app</span>
        </div>
        <Link
          href="/"
          className="ml-auto font-mono text-sm font-semibold tracking-tight text-[var(--color-ink)]"
        >
          env<span className="text-[var(--color-public)]">.</span>inspector
        </Link>
        <a
          href="https://github.com"
          className="hidden font-mono text-xs text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] sm:inline"
        >
          fork on GitHub
        </a>
      </div>
    </header>
  )
}
