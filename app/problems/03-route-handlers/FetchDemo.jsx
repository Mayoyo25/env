'use client'

import { useState } from 'react'

export default function FetchDemo({ endpoint, label, tone }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function run() {
    setLoading(true)
    try {
      const res = await fetch(endpoint)
      const json = await res.json()
      setResult(json)
    } finally {
      setLoading(false)
    }
  }

  const border = tone === 'danger' ? 'border-[var(--color-danger)]/40' : 'border-[var(--color-public)]/40'

  return (
    <div className={`rounded-lg border ${border} bg-[var(--color-panel)] p-4`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <code className="font-mono text-xs text-[var(--color-ink-muted)]">GET {endpoint}</code>
        <button
          type="button"
          onClick={run}
          disabled={loading}
          className="rounded-md border border-[var(--color-border)] px-3 py-1 font-mono text-xs text-[var(--color-ink)] transition hover:border-[var(--color-ink-muted)] disabled:opacity-50"
        >
          {loading ? 'Fetching…' : `Call ${label}`}
        </button>
      </div>
      <pre className="min-h-[64px] overflow-x-auto rounded-md bg-black/30 p-3 font-mono text-[12px] text-[var(--color-ink)]/90">
        {result ? JSON.stringify(result, null, 2) : '// response will appear here'}
      </pre>
    </div>
  )
}
