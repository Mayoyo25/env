import ProblemShell from '@/components/ProblemShell'
import ValueCard from '@/components/ValueCard'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'
import { mask } from '@/lib/format'

const meta = getProblem('01-public-vs-secret')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn="Every environment variable in Next.js starts out server-only. NEXT_PUBLIC_ is not a security feature — it's an opt-in flag that tells the build step 'inline this into the browser bundle.' Nothing else about your setup changes that default."
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          What this Server Component actually sees
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          This whole page is a Server Component. It runs only on the server (or, for static
          content like this, once at build time). It can read every variable in{' '}
          <code className="font-mono">.env.local</code> — public or not.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <ValueCard
            name="NEXT_PUBLIC_SITE_NAME"
            value={process.env.NEXT_PUBLIC_SITE_NAME}
            tag="Public"
            tone="public"
            note="Prefixed with NEXT_PUBLIC_, so Next.js inlines the literal string into the client JS bundle at build time. Safe to show in full."
          />
          <ValueCard
            name="NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"
            value={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}
            tag="Public"
            tone="public"
            note="Stripe's own naming convention: 'publishable' keys are designed to sit in client-side code. More on this in Problem 08."
          />
          <ValueCard
            name="DATABASE_URL"
            value={mask(process.env.DATABASE_URL)}
            tag="Server-only · masked"
            tone="danger"
            note="No prefix, so this never gets inlined into client JS. We're only showing a masked preview here on purpose — see the danger box below for what happens if a page prints it in full."
          />
          <ValueCard
            name="STRIPE_SECRET_KEY"
            value={mask(process.env.STRIPE_SECRET_KEY)}
            tag="Server-only · masked"
            tone="danger"
            note="Same story. Stripe calls this a 'secret' key for a reason: it can charge cards and issue refunds."
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          The .env.local behind this page
        </h2>
        <CodeBlock filename=".env.local">
{`# public — inlined into the browser bundle at build time
NEXT_PUBLIC_SITE_NAME="env.inspector"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_DEMO_51FAKEKEYnotreal0000000000"

# server-only — never inlined, only available in Node.js code
DATABASE_URL="postgres://demo_user:demo_password@localhost:5432/demo_db"
STRIPE_SECRET_KEY="sk_test_DEMO_51FAKEKEYnotreal0000000000"`}
        </CodeBlock>
      </section>

      <Callout kind="error" title="What would happen if we skipped the mask">
        If this page rendered <code className="font-mono">{'{process.env.DATABASE_URL}'}</code>{' '}
        directly instead of a masked preview, the full connection string — username,
        password, host — would be sitting in the page&apos;s HTML for anyone who views source.
        &quot;It&apos;s a server-only variable&quot; only protects the value while it stays out of
        anything the server sends back. Problem 06 stages exactly this mistake so you can see it
        happen.
      </Callout>

      <InspectSteps
        steps={[
          <>
            View source on this page (<code className="font-mono">Ctrl/Cmd+U</code>) and search
            for <code className="font-mono">env.inspector</code>. You&apos;ll find it in the
            rendered HTML.
          </>,
          <>
            Open DevTools → <strong>Sources</strong> (Chrome) or{' '}
            <strong>Debugger</strong> (Firefox), then use &quot;Search across all files&quot; for{' '}
            <code className="font-mono">NEXT_PUBLIC_SITE_NAME</code>. You&apos;ll find it
            hard-coded inside a compiled <code className="font-mono">.js</code> chunk — proof
            it was inlined at build time, not fetched at request time.
          </>,
          <>
            Now search all files for a fragment of the database URL, like{' '}
            <code className="font-mono">demo_password</code>. It won&apos;t be there. The masked
            card above only ever sent a partial preview to the browser.
          </>,
        ]}
      />

      <Checklist
        items={[
          {
            q: 'Any variable you put in .env.local is automatically hidden from the browser.',
            answer: false,
            explain:
              'Server-only is the default while the value stays in server-side code. The moment a Server Component prints it into a response, that protection is gone — the platform doesn’t track it as "still a secret" afterward.',
          },
          {
            q: 'NEXT_PUBLIC_ variables are replaced with a literal value at build time, not looked up at request time.',
            answer: true,
            explain:
              'That’s exactly why changing a NEXT_PUBLIC_ value after deploying does nothing until you rebuild — covered in Problem 07.',
          },
          {
            q: 'A variable without the NEXT_PUBLIC_ prefix is completely inaccessible to Server Components.',
            answer: false,
            explain:
              'The opposite is true — Server Components, Route Handlers, Middleware, and Server Actions can all read server-only variables. The prefix only controls what reaches client-side JavaScript.',
          },
        ]}
      />
    </ProblemShell>
  )
}
