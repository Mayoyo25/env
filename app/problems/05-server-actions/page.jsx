import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'
import ActionDemo from './ActionDemo'
import { chargeCardLeaky, chargeCardSafe } from './actions'

const meta = getProblem('05-server-actions')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn={'A Server Action ("use server") is a function that runs on the server even though you call it like a normal function from client code. It\'s a Route Handler wearing a function signature — the same rule applies: whatever it returns is sent to the browser.'}
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Run both actions
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Both buttons call a <code className="font-mono">&quot;use server&quot;</code> function
          that reads the same <code className="font-mono">STRIPE_SECRET_KEY</code>. Compare the
          two results.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <ActionDemo action={chargeCardLeaky} label="the leaky action" tone="danger" />
          <ActionDemo action={chargeCardSafe} label="the safe action" tone="public" />
        </div>
      </section>

      <CodeBlock filename="actions.js">
{`'use server'

// DANGER — returns the raw secret to whoever called this action
export async function chargeCardLeaky() {
  return { ok: true, usedKey: process.env.STRIPE_SECRET_KEY }
}

// SAFE — returns only a derived, non-sensitive result
export async function chargeCardSafe() {
  const key = process.env.STRIPE_SECRET_KEY || ''
  return { ok: true, chargedWithKeyEndingIn: key.slice(-4) }
}`}
      </CodeBlock>

      <Callout kind="error" title="Why this one catches people off guard">
        Server Actions feel local — you import a function and call it, no{' '}
        <code className="font-mono">fetch()</code>, no URL, no visible network request in your own
        code. Under the hood, Next.js still sends an HTTP request and serializes the return value
        back to the client. If it &quot;feels like calling a function,&quot; it&apos;s easy to
        forget that the return value is just as public as a Route Handler&apos;s JSON.
      </Callout>

      <InspectSteps
        steps={[
          <>
            Open DevTools → <strong>Network</strong> before clicking either button. You&apos;ll
            see a POST request fire for each action, even though your code never wrote a{' '}
            <code className="font-mono">fetch</code> call.
          </>,
          <>
            Inspect the response body of the leaky action&apos;s request. The secret is right
            there in the serialized action result, same shape as a Route Handler response.
          </>,
          <>
            Compare against the safe action&apos;s request — same server-side capability, but
            the response never contains anything an attacker could reuse.
          </>,
        ]}
      />

      <Checklist
        items={[
          {
            q: 'Calling a Server Action from a Client Component looks like a normal function call, but Next.js still sends it over the network.',
            answer: true,
            explain:
              'Server Actions compile down to a request/response under the hood — the syntax is what changed, not the fundamental client/server boundary.',
          },
          {
            q: 'Because Server Actions run on the server, any value they return is safe to send to the client.',
            answer: false,
            explain:
              'Identical rule to Route Handlers: the code location is server-side, but the return value is serialized and delivered to whoever invoked the action.',
          },
          {
            q: 'The fix is the same pattern as Route Handlers: return derived, non-sensitive data instead of the raw secret.',
            answer: true,
            explain:
              'Compute what the client actually needs on the server, and only return that.',
          },
        ]}
      />
    </ProblemShell>
  )
}
