import { connection } from 'next/server'

async function StaticTimestamp() {
  // No request-time API is awaited here, so in a production build this
  // component is eligible for static rendering — evaluated once, then
  // reused for every visitor until the next `next build`.
  const value = new Date().toISOString()
  return <TimestampCard label="Default (can be static)" value={value} />
}

async function DynamicTimestamp() {
  // Calling connection() explicitly opts this component into dynamic
  // rendering — Next.js now evaluates it fresh on every request, so
  // process.env reads inside it reflect the value at request time, not
  // whatever was true when `next build` ran.
  await connection()
  const value = new Date().toISOString()
  return <TimestampCard label="Dynamic (await connection())" value={value} />
}

function TimestampCard({ label, value }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wide text-[var(--color-ink-muted)]">
        {label}
      </div>
      <div className="font-mono text-sm text-[var(--color-ink)]">{value}</div>
    </div>
  )
}

export default function TimestampCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <StaticTimestamp />
      <DynamicTimestamp />
    </div>
  )
}
