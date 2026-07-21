'use client'

import { useState } from 'react'

export default function HeadersDemo() {
  const [headers, setHeaders] = useState(null)
  const [loading, setLoading] = useState(false)

  async function run() {
    setLoading(true)
    try {
      const res = await fetch('/api/middleware-demo', { cache: 'no-store' })
      const collected = {}
      res.headers.forEach((value, key) => {
        collected[key] = value
      })
      setHeaders(collected)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <code className="font-mono text-xs text-[var(--color-ink-muted)]">
          GET /api/middleware-demo
        </code>
        <button
          type="button"
          onClick={run}
          disabled={loading}
          className="rounded-md border border-[var(--color-border)] px-3 py-1 font-mono text-xs text-[var(--color-ink)] transition hover:border-[var(--color-ink-muted)] disabled:opacity-50"
        >
          {loading ? 'Fetching…' : 'Fetch & inspect headers'}
        </button>
      </div>
      <pre className="min-h-[120px] overflow-x-auto rounded-md bg-black/30 p-3 font-mono text-[12px] leading-relaxed">
        {headers
          ? Object.entries(headers)
              .map(([k, v]) => `${k}: ${v}`)
              .join('\n')
          : '// response headers will appear here'}
      </pre>
      {headers?.['x-demo-danger-leak'] ? (
        <p className="mt-2 font-mono text-[11px] text-[var(--color-danger)]">
          ↑ x-demo-danger-leak carries the full secret, in a header nobody usually thinks to check.
        </p>
      ) : null}
    </div>
  )
}
