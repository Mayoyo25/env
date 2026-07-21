import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'
import TimestampCards from './TimestampCards'

const meta = getProblem('07-build-time-vs-runtime')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn="NEXT_PUBLIC_ values get replaced with literal strings during `next build`. That's a feature — it's how they end up in the client bundle at all — but it also means they're frozen the moment the build finishes."
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Live demo: default vs dynamic rendering
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Both cards below print a timestamp. Reload this page a few times.
        </p>
        <TimestampCards />
        <Callout kind="warn" title="A note on next dev">
          In development, Next.js re-renders on every request regardless, so both timestamps will
          change here no matter what. To see the real difference — one timestamp frozen at
          build time, the other fresh per request — run{' '}
          <code className="font-mono">npm run build &amp;&amp; npm start</code> and reload this
          page there instead.
        </Callout>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Why this bites teams using one build across environments
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          If you build a single Docker image and promote it from staging to production, or run{' '}
          <code className="font-mono">next build</code> once in CI and deploy the same output
          everywhere, every <code className="font-mono">NEXT_PUBLIC_</code> value is already baked
          in. Changing an environment variable in your hosting dashboard afterward does nothing
          until the next build.
        </p>
        <CodeBlock filename="app/page.js">
{`import { connection } from 'next/server'

export default async function Page() {
  await connection()
  // cookies, headers, and other request-time APIs also opt a component
  // into dynamic rendering — this line means the read below happens
  // per-request, not once at build time.
  const value = process.env.MY_VALUE
  // ...
}`}
        </CodeBlock>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          A second, unrelated way to accidentally lose inlining
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Next.js only inlines <code className="font-mono">NEXT_PUBLIC_</code> references it can
          find with a static analysis pass — a literal{' '}
          <code className="font-mono">process.env.NEXT_PUBLIC_X</code>. Anything computed
          dynamically is invisible to that pass.
        </p>
        <CodeBlock filename="dynamic-lookup.js">
{`// ✅ inlined at build time
setupAnalytics(process.env.NEXT_PUBLIC_ANALYTICS_ID)

// ❌ NOT inlined — the variable name isn't known until runtime,
// so in the browser this silently resolves to undefined
const key = 'NEXT_PUBLIC_ANALYTICS_ID'
setupAnalytics(process.env[key])`}
        </CodeBlock>
      </section>

      <InspectSteps
        steps={[
          <>
            Run <code className="font-mono">npm run build &amp;&amp; npm start</code>, load this
            page, and note both timestamps. Reload several times: the &quot;Default&quot; card
            should stop changing (or only change on a fresh deploy) while the
            &quot;Dynamic&quot; card keeps updating.
          </>,
          <>
            In DevTools → <strong>Sources</strong>, search the compiled bundle for a
            NEXT_PUBLIC_ value's literal string — you&apos;ll find it hard-coded, which is
            exactly why it can&apos;t change without a rebuild.
          </>,
          <>
            If you use Vercel, compare a Preview deployment&apos;s environment variables against
            Production in your project settings — each triggers its own build, so each gets
            its own frozen values. Covered in more depth in Problem 09.
          </>,
        ]}
      />

      <Checklist
        items={[
          {
            q: 'Changing a NEXT_PUBLIC_ variable in your hosting dashboard updates already-deployed pages immediately.',
            answer: false,
            explain:
              'The value was inlined at the last `next build`. It takes effect on the next build/deploy, not retroactively.',
          },
          {
            q: 'Calling connection() (or reading cookies/headers) inside a Server Component opts it into per-request rendering.',
            answer: true,
            explain:
              'Any request-time API pushes a component out of static rendering, so process.env reads inside it happen at request time instead of build time.',
          },
          {
            q: 'process.env[someVariableName] gets inlined the same way process.env.NEXT_PUBLIC_X does.',
            answer: false,
            explain:
              'Next.js’s build-time replacement only recognizes a literal, statically-analyzable reference. A dynamic lookup by variable name isn’t inlined and resolves to undefined in the browser.',
          },
        ]}
      />
    </ProblemShell>
  )
}
