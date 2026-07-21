'use client'

// DANGER: this Client Component only knows the secret because its parent
// Server Component passed it in as a prop. React Server Components serialize
// every prop crossing the server/client boundary into the page's initial
// payload — so this string is now sitting in the HTML and in the RSC
// payload, in full, for anyone who looks.
export default function ClientLeakDemo({ secret }) {
  return (
    <div className="rounded-md border border-[var(--color-danger)]/40 bg-[var(--color-danger)]/10 p-3 font-mono text-[13px] text-[var(--color-danger)]">
      {'<ClientLeakDemo secret="…"> received: '}
      {secret}
    </div>
  )
}
