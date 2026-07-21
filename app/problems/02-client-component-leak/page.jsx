import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'
import ClientLeakDemo from './ClientLeakDemo'
import ClientSafeDemo from './ClientSafeDemo'

const meta = getProblem('02-client-component-leak')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn={'A file marked "use client" can\'t magically read server-only variables — but it can still leak one, if a Server Component hands it over as a prop. The leak isn\'t in the client code; it\'s in the handoff.'}
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Demo A — reading process.env directly (safe by design)
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          <code className="font-mono">ClientSafeDemo</code> is a Client Component that reads{' '}
          <code className="font-mono">process.env.STRIPE_SECRET_KEY</code> itself, with no help
          from a parent. Since that variable was never prefixed with{' '}
          <code className="font-mono">NEXT_PUBLIC_</code>, Next.js never inlined a value for it in
          this bundle.
        </p>
        <ClientSafeDemo />
        <CodeBlock filename="ClientSafeDemo.jsx">
{`'use client'

export default function ClientSafeDemo() {
  const value = process.env.STRIPE_SECRET_KEY
  // → undefined in the browser, every time, regardless of the
  //   real value on the server. Next.js only inlines NEXT_PUBLIC_*.
  return <div>{String(value)}</div>
}`}
        </CodeBlock>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Demo B — the actual leak: passing it down as a prop
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          This page (a Server Component) reads{' '}
          <code className="font-mono">process.env.STRIPE_SECRET_KEY</code> and passes it straight
          into <code className="font-mono">ClientLeakDemo</code> as a prop, the way you might pass
          a value down to render it nicely. Watch what happens.
        </p>
        <ClientLeakDemo secret={process.env.STRIPE_SECRET_KEY} />
        <CodeBlock filename="page.jsx (Server Component)">
{`import ClientLeakDemo from './ClientLeakDemo'

export default function Page() {
  // DANGER — this value now has to cross the server/client boundary,
  // which means React serializes it into the page's initial payload.
  return <ClientLeakDemo secret={process.env.STRIPE_SECRET_KEY} />
}`}
        </CodeBlock>
      </section>

      <Callout kind="error" title="Why the NEXT_PUBLIC_ prefix didn't save you here">
        The prefix system only controls whether Next.js <em>inlines</em> a value into compiled
        client JavaScript. It has no idea a Server Component just handed the same value to a
        Client Component as a prop through a completely different path — serialized props in
        the React Server Components payload. Both routes end up in the browser; the framework
        only automatically blocks one of them.
      </Callout>

      <InspectSteps
        steps={[
          <>
            View source on this page and search for{' '}
            <code className="font-mono">sk_test_DEMO</code>. You&apos;ll find the full secret key
            sitting in the HTML, inside the RSC payload React streamed down for{' '}
            <code className="font-mono">ClientLeakDemo</code>.
          </>,
          <>
            Open DevTools → <strong>Network</strong>, reload the page, and inspect the
            document response for this URL. The same string is right there in the response body
            — this is not something that requires reading minified JS to find.
          </>,
          <>
            Now search the same response for <code className="font-mono">STRIPE_SECRET_KEY</code>{' '}
            without a prefix mismatch — you&apos;ll only find it near the leaked component, not
            anywhere near Demo A, which never touched it.
          </>,
        ]}
      />

      <Callout kind="success" title="The fix">
        Don&apos;t pass secrets to Client Components at all. If the UI needs something derived
        from a secret — &quot;is Stripe connected?&quot;, &quot;last 4 digits&quot;, a computed
        total — compute that derived, non-sensitive value on the server and pass{' '}
        <em>that</em> down instead.
      </Callout>

      <Checklist
        items={[
          {
            q: 'A Client Component can read a server-only variable if it imports process.env itself.',
            answer: false,
            explain:
              'Next.js only inlines NEXT_PUBLIC_-prefixed values into the client bundle, so the reference resolves to undefined in the browser.',
          },
          {
            q: 'Passing a server-only variable as a prop into a Client Component can leak it to the browser.',
            answer: true,
            explain:
              'The value has to cross the server/client boundary through the RSC payload, which is sent to and readable in the browser — same risk as printing it directly into HTML.',
          },
          {
            q: 'The safest fix is to keep passing the secret down, but rename the prop to something less obvious.',
            answer: false,
            explain:
              'Renaming changes nothing about what ends up in the response. Compute a derived, non-sensitive value on the server and pass that instead.',
          },
        ]}
      />
    </ProblemShell>
  )
}
