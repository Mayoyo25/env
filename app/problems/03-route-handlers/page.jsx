import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'
import FetchDemo from './FetchDemo'

const meta = getProblem('03-route-handlers')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn="A Route Handler only ever runs on the server — that part is guaranteed. What is not guaranteed is what you decide to put in the response body, and a JSON response is exactly as public as a page's HTML."
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Try both endpoints
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Both routes read the exact same server-only <code className="font-mono">STRIPE_SECRET_KEY</code>.
          Click each and compare what actually comes back.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FetchDemo endpoint="/api/leak-secret" label="the bad route" tone="danger" />
          <FetchDemo endpoint="/api/safe-derived" label="the safe route" tone="public" />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          The two implementations
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock filename="app/api/leak-secret/route.js">
{`export async function GET() {
  return Response.json({
    ok: true,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    databaseUrl: process.env.DATABASE_URL,
  })
}`}
          </CodeBlock>
          <CodeBlock filename="app/api/safe-derived/route.js">
{`export async function GET() {
  const key = process.env.STRIPE_SECRET_KEY || ''
  return Response.json({
    ok: true,
    stripeKeyConfigured: Boolean(key),
    stripeKeyLast4: key.slice(-4),
  })
}`}
          </CodeBlock>
        </div>
      </section>

      <Callout kind="error" title="This is a public HTTP endpoint, full stop">
        Anyone who can reach your deployed URL can call{' '}
        <code className="font-mono">/api/leak-secret</code> directly — no browser, no
        JavaScript, no login required unless you add one. Running &quot;on the server&quot;
        protects the code that computes a value; it says nothing about what you choose to send
        back.
      </Callout>

      <InspectSteps
        steps={[
          <>
            Open DevTools → <strong>Network</strong>, click both buttons above, and look at
            each request. You&apos;ll see the full key in the response for one and only a
            last-4 preview in the other.
          </>,
          <>
            Try it outside the browser entirely: run{' '}
            <code className="font-mono">curl https://your-app.vercel.app/api/leak-secret</code>{' '}
            from a terminal once deployed. No dev tools needed — the leak is just sitting in
            plain HTTP.
          </>,
          <>
            Check response headers on both requests too. <code className="font-mono">Server</code>,{' '}
            <code className="font-mono">X-Powered-By</code>, and caching headers can leak
            information about your stack even when the body looks clean — worth a scan on real
            projects.
          </>,
        ]}
      />

      <Checklist
        items={[
          {
            q: 'Because Route Handlers run on the server, anything they return is automatically safe.',
            answer: false,
            explain:
              'The code runs server-side, but the response body is public HTTP, reachable by anyone with the URL — including scripts, not just browsers.',
          },
          {
            q: 'The fix is to compute derived, non-sensitive fields from the secret and return only those.',
            answer: true,
            explain:
              'Keep the raw secret in server memory only, and design the response around what the client actually needs to know.',
          },
          {
            q: 'Adding authentication to a Route Handler is unrelated to whether its response leaks secrets.',
            answer: false,
            explain:
              'Auth controls who can call the route; it doesn’t change what you put in the response for whoever is allowed to call it. You generally want both: appropriate access control and a response body that never contains raw secrets.',
          },
        ]}
      />
    </ProblemShell>
  )
}
