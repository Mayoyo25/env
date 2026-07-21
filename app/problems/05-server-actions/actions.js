'use server'

// DANGER — this Server Action runs entirely on the server, and could
// legitimately use the secret key to call Stripe. The mistake is what it
// returns: whatever a Server Action returns gets serialized and sent back
// to the calling Client Component, just like a Route Handler's JSON body.
export async function chargeCardLeaky() {
  await new Promise((r) => setTimeout(r, 300))
  return {
    ok: true,
    usedKey: process.env.STRIPE_SECRET_KEY,
  }
}

// SAFE — same server-side capability, but the return value only contains
// a derived, non-sensitive result.
export async function chargeCardSafe() {
  await new Promise((r) => setTimeout(r, 300))
  const key = process.env.STRIPE_SECRET_KEY || ''
  return {
    ok: true,
    chargedWithKeyEndingIn: key.slice(-4),
  }
}
