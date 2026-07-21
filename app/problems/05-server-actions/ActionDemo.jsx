'use client'

import { useState } from 'react'

export default function ActionDemo({ action, label, tone }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function run() {
    setLoading(true)
    try {
      const data = await action()
      setResult(data)
    } finally {
      setLoading(false)
    }
  }

  const border = tone === 'danger' ? 'border-[var(--color-danger)]/40' : 'border-[var(--color-public)]/40'

  return (
    <div className={`rounded-lg border ${border} bg-[var(--color-panel)] p-4`}>
      <button
        type="button"
        onClick={run}
        disabled={loading}
        className="mb-3 rounded-md border border-[var(--color-border)] px-3 py-1 font-mono text-xs text-[var(--color-ink)] transition hover:border-[var(--color-ink-muted)] disabled:opacity-50"
      >
        {loading ? 'Running action…' : `Run ${label}`}
      </button>
      <pre className="min-h-[64px] overflow-x-auto rounded-md bg-black/30 p-3 font-mono text-[12px] text-[var(--color-ink)]/90">
        {result ? JSON.stringify(result, null, 2) : '// action result will appear here'}
      </pre>
    </div>
  )
}
