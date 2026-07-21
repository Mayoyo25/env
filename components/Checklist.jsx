'use client'

import { useState } from 'react'

// items: [{ q: string, answer: boolean, explain: string }]
export default function Checklist({ items }) {
  const [answers, setAnswers] = useState({})
  const [revealed, setRevealed] = useState({})

  function answer(i, value) {
    setAnswers((prev) => ({ ...prev, [i]: value }))
    setRevealed((prev) => ({ ...prev, [i]: true }))
  }

  const answeredCount = Object.keys(revealed).length
  const correctCount = items.filter((item, i) => revealed[i] && answers[i] === item.answer).length

  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wide text-[var(--color-accent)]">
          Self-check
        </span>
        <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
          {answeredCount}/{items.length} answered
          {answeredCount > 0 ? ` · ${correctCount} correct` : ''}
        </span>
      </div>
      <ul className="divide-y divide-[var(--color-border-soft)]">
        {items.map((item, i) => {
          const isRevealed = revealed[i]
          const isCorrect = isRevealed && answers[i] === item.answer
          return (
            <li key={i} className="px-4 py-3.5">
              <p className="mb-2.5 text-sm text-[var(--color-ink)]/90">{item.q}</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => answer(i, true)}
                  disabled={isRevealed}
                  className={`rounded-md border px-3 py-1 text-xs font-mono transition disabled:cursor-default ${
                    isRevealed && answers[i] === true
                      ? isCorrect
                        ? 'border-[var(--color-public)] bg-[var(--color-public)]/10 text-[var(--color-public)]'
                        : 'border-[var(--color-danger)] bg-[var(--color-danger)]/10 text-[var(--color-danger)]'
                      : 'border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)]'
                  }`}
                >
                  True
                </button>
                <button
                  type="button"
                  onClick={() => answer(i, false)}
                  disabled={isRevealed}
                  className={`rounded-md border px-3 py-1 text-xs font-mono transition disabled:cursor-default ${
                    isRevealed && answers[i] === false
                      ? isCorrect
                        ? 'border-[var(--color-public)] bg-[var(--color-public)]/10 text-[var(--color-public)]'
                        : 'border-[var(--color-danger)] bg-[var(--color-danger)]/10 text-[var(--color-danger)]'
                      : 'border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink-muted)]'
                  }`}
                >
                  False
                </button>
                {isRevealed ? (
                  <span
                    className={`font-mono text-xs ${isCorrect ? 'text-[var(--color-public)]' : 'text-[var(--color-danger)]'}`}
                  >
                    {isCorrect ? '✓ correct' : `✕ answer: ${item.answer ? 'True' : 'False'}`}
                  </span>
                ) : null}
              </div>
              {isRevealed ? (
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                  {item.explain}
                </p>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
