// The response body here is intentionally boring — this demo is about
// what proxy.js (Next.js 16's renamed middleware) attaches to the
// response as HEADERS, not what this route returns as a body.
export async function GET() {
  return Response.json({
    ok: true,
    note: 'Inspect the response HEADERS for this request, not just this body.',
  })
}
