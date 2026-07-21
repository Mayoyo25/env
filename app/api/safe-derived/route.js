// SAFE — the fixed version for /problems/03-route-handlers.
//
// The secret is still read on the server, and could still be used here to
// call a real API (Stripe, a database, etc). The difference is what gets
// sent back: only a value derived from the secret, never the secret itself.
export async function GET() {
  const key = process.env.STRIPE_SECRET_KEY || ''
  const looksValid = key.startsWith('sk_')
  const last4 = key.slice(-4)

  return Response.json({
    ok: true,
    stripeKeyConfigured: Boolean(key),
    stripeKeyLooksValid: looksValid,
    stripeKeyLast4: last4,
  })
}
