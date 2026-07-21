import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import ValueCard from '@/components/ValueCard'
import { getProblem } from '@/lib/problems'
import { mask } from '@/lib/format'

const meta = getProblem('06-ssr-misconception')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn={'Server-Side Rendering is not an API. An API returns data to a caller that then decides what to do with it. SSR renders a document and sends the whole document to the browser. "It ran on the server" and "the browser never sees it" are two different claims — this page stages the mistake of assuming the first implies the second.'}
    >
      <Callout kind="error" title="Live demo — this page is currently leaking a (fake) secret">
        The card below renders <code className="font-mono">process.env.STRIPE_SECRET_KEY</code>{' '}
        directly into this Server Component&apos;s JSX, in full. It is a real demo value, but this
        is exactly what a real leak looks like: no client-side code did this, no fetch call did
        this, no build misconfiguration did this. A Server Component simply printed a server-only
        variable into the markup it returned, and that markup is the HTML sent to your browser
        right now.
      </Callout>

      <ValueCard
        name="process.env.STRIPE_SECRET_KEY"
        value={process.env.STRIPE_SECRET_KEY}
        tag="Leaked"
        tone="danger"
        note="Rendered in full, on purpose, for this demo only."
      />

      <CodeBlock filename="page.jsx (the mistake)">
{`export default function Page() {
  // This function runs on the server. That part is true.
  // But its return value is the HTML sent to the browser — the two
  // facts are unrelated to each other.
  return <div>{process.env.STRIPE_SECRET_KEY}</div>
}`}
      </CodeBlock>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          The fix: use the secret, render the outcome
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          The correct pattern still runs entirely on the server — it just never puts the raw
          value into what gets returned.
        </p>
        <ValueCard
          name="process.env.STRIPE_SECRET_KEY"
          value={mask(process.env.STRIPE_SECRET_KEY)}
          tag="Masked"
          tone="public"
          note="Same variable, same server, same request. The only difference is what the JSX returns."
        />
        <CodeBlock filename="page.jsx (the fix)">
{`export default async function Page() {
  const key = process.env.STRIPE_SECRET_KEY || ''
  // Use the key server-side — call an API, query a DB, sign something —
  // then render only what the browser actually needs to see.
  const preview = key.slice(0, 4) + '••••••••' + key.slice(-2)
  return <div>{preview}</div>
}`}
        </CodeBlock>
      </section>

      <Callout kind="info" title="Where this misconception usually comes from">
        Developers coming from a client-only framework (plain React, a SPA calling a separate
        backend) are used to a hard wall between &quot;my server&quot; and &quot;my UI code.&quot;
        Server Components blur that line on purpose — they let you write server-only logic
        inline with your UI, which is powerful, but it means the old assumption
        &quot;this code only runs on my server, so it&apos;s safe&quot; is no longer enough by
        itself. The question that matters now is: what does this component <em>return</em>?
      </Callout>

      <InspectSteps
        steps={[
          <>
            View source on this page right now (<code className="font-mono">Ctrl/Cmd+U</code>)
            and search for <code className="font-mono">sk_test_DEMO</code>. It&apos;s in the raw
            HTML — no DevTools JS inspection required, because this never touched
            client-side JavaScript at all.
          </>,
          <>
            Disable JavaScript entirely in DevTools (Command Menu → &quot;Disable
            JavaScript&quot;) and reload. The leaked value is still on the page. That&apos;s the
            clearest possible proof that this has nothing to do with client-side code.
          </>,
          <>
            Compare with the masked card: search the page source for the last four characters of
            the real key printed above it — you&apos;ll find them only inside the first,
            intentionally-leaky card.
          </>,
        ]}
      />

      <Checklist
        items={[
          {
            q: '"This code runs on the server" is enough on its own to guarantee a value stays private.',
            answer: false,
            explain:
              'It guarantees the code executes server-side. It says nothing about what that code returns — and for a Server Component, the return value is the HTML sent to the browser.',
          },
          {
            q: 'Server-Side Rendering works like calling an API: the server computes something and only the caller who asked for it sees the result.',
            answer: false,
            explain:
              'SSR renders a full document that is sent to every visitor who requests that page. There’s no separate "caller" who alone receives a private result — the rendered HTML is public to whoever loads the page.',
          },
          {
            q: 'Disabling JavaScript in the browser would hide a secret that was rendered directly into a Server Component’s HTML.',
            answer: false,
            explain:
              'The opposite — this kind of leak lives in the raw HTML itself, before any JavaScript runs, so it survives even with scripting fully disabled.',
          },
        ]}
      />
    </ProblemShell>
  )
}
