'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { problems } from '@/lib/problems'
import Badge from './Badge'

const RISK_TAG = {
  danger: { tone: 'danger', label: '!' },
  warning: { tone: 'warning', label: '⚠' },
  info: { tone: 'info', label: 'i' },
  safe: { tone: 'public', label: '✓' },
}

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav className="space-y-1">
      <Link
        href="/"
        className={`block rounded-md px-3 py-2 font-mono text-xs uppercase tracking-wide transition ${
          pathname === '/'
            ? 'bg-white/[0.06] text-[var(--color-ink)]'
            : 'text-[var(--color-ink-muted)] hover:bg-white/[0.03] hover:text-[var(--color-ink)]'
        }`}
      >
        Home
      </Link>
      <div className="pt-2 pb-1 pl-3 font-mono text-[10px] uppercase tracking-wide text-[var(--color-ink-faint)]">
        Problems
      </div>
      {problems.map((p) => {
        const href = `/problems/${p.slug}`
        const active = pathname === href
        const tag = RISK_TAG[p.risk] || RISK_TAG.info
        return (
          <Link
            key={p.slug}
            href={href}
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
              active
                ? 'bg-white/[0.06] text-[var(--color-ink)]'
                : 'text-[var(--color-ink-muted)] hover:bg-white/[0.03] hover:text-[var(--color-ink)]'
            }`}
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border font-mono text-[9px] ${
                tag.tone === 'danger'
                  ? 'border-[var(--color-danger)]/50 text-[var(--color-danger)]'
                  : tag.tone === 'warning'
                    ? 'border-[var(--color-warning)]/50 text-[var(--color-warning)]'
                    : tag.tone === 'public'
                      ? 'border-[var(--color-public)]/50 text-[var(--color-public)]'
                      : 'border-[var(--color-info)]/50 text-[var(--color-info)]'
              }`}
            >
              {tag.label}
            </span>
            <span className="truncate">
              {String(p.order).padStart(2, '0')}. {p.title}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
