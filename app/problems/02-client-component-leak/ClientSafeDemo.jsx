'use client'

// SAFE (if slightly by accident): this Client Component never received the
// secret as a prop. It reads process.env directly, and because
// STRIPE_SECRET_KEY has no NEXT_PUBLIC_ prefix, Next.js never inlined it
// into this bundle — so the reference resolves to undefined at runtime in
// the browser, no matter how the value looks on the server.
export default function ClientSafeDemo() {
  const value = process.env.STRIPE_SECRET_KEY
  const publicValue = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

  return (
    <div className="space-y-2 rounded-md border border-[var(--color-public)]/40 bg-[var(--color-public)]/10 p-3 font-mono text-[13px] text-[var(--color-public)]">
      <div>process.env.STRIPE_SECRET_KEY → {String(value)}</div>
      <div>process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY → {String(publicValue)}</div>
    </div>
  )
}
