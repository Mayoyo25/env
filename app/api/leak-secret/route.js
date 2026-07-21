// DANGER — intentionally bad example for /problems/03-route-handlers.
//
// This runs entirely on the server. That part is fine. The mistake is what
// it puts in the response body: the actual secret, not a derived value.
// Anyone who calls this endpoint — from a browser tab, curl, or a public
// API explorer — gets the real key back.
export async function GET() {
  return Response.json({
    ok: true,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    databaseUrl: process.env.DATABASE_URL,
  })
}
