import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'

const meta = getProblem('10-inspect-like-a-pro')

const TECHNIQUES = [
  {
    title: 'View Source',
    when: 'Anything a Server Component rendered directly into HTML.',
    how: 'Ctrl/Cmd+U, then search (Ctrl/Cmd+F) for a fragment of the value you’re worried about. This is the raw response — no JavaScript has run yet.',
  },
  {
    title: 'DevTools → Sources / Debugger',
    when: 'Anything Next.js inlined into a compiled JS chunk (any NEXT_PUBLIC_ value).',
    how: '"Search across all files" (Ctrl/Cmd+Shift+F in Chrome) for the literal value. If it’s inlined, it’ll show up hard-coded somewhere under _next/static.',
  },
  {
    title: 'Network tab',
    when: 'Route Handler and Server Action responses, plus request/response headers.',
    how: 'Reload with Network open, click a request, check both the Response body and the Headers panel — a header leak is easy to miss if you only ever look at the body.',
  },
  {
    title: 'curl (or any HTTP client)',
    when: 'Confirming a leak has nothing to do with your browser or its extensions.',
    how: 'curl -I https://your-app/some/path for headers only, or plain curl for the full body. If it shows up here, it’s a server-side issue, full stop.',
  },
  {
    title: 'Bundle grep (automated)',
    when: 'Catching a leak before you ever deploy, as part of your own workflow.',
    how: 'npm run verify builds the app, then scans everything under .next/static for values that should never be there. See below.',
  },
]

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn="Every problem in this project pointed you at a specific inspection technique. This page collects all of them in one place, plus a script that automates the most reliable one."
    >
      <section className="space-y-4">
        {TECHNIQUES.map((t) => (
          <div
            key={t.title}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4"
          >
            <h3 className="font-sans text-sm font-semibold text-[var(--color-ink)]">{t.title}</h3>
            <p className="mt-1 text-xs text-[var(--color-ink-faint)]">Use for: {t.when}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">{t.how}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Automate it: npm run verify
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          This repo ships <code className="font-mono">scripts/check-leaks.mjs</code>. It builds the
          app, then walks every file under <code className="font-mono">.next/static</code> —
          the exact set of files your browser downloads — checking that none of the server-only
          demo values leaked in, and that the public one did.
        </p>
        <CodeBlock filename="terminal">
{`npm run verify
# runs: next build && node scripts/check-leaks.mjs`}
        </CodeBlock>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Try it after visiting Problem 06 or 02 with a modified page that accidentally prints a
          secret — the script will fail the build with the exact file the value showed up in.
          Wiring something like this into CI (a pre-deploy step, a GitHub Action) turns
          &quot;I hope nobody leaked a key&quot; into an actual gate.
        </p>
      </section>

      <Callout kind="warn" title="If you ever find a real leak">
        Treat any exposed value as compromised the moment it’s visible in a public response —
        even if you fix the code five minutes later. Browsers, proxies, CDNs, and crawlers cache
        aggressively, and a key that was public even briefly should be rotated at the provider, not
        just removed from your code. For real projects, secret-scanning tools like{' '}
        <code className="font-mono">gitleaks</code> or GitGuardian can also catch a credential
        committed to git history, which this project’s script doesn’t cover.
      </Callout>

      <Checklist
        items={[
          {
            q: 'If you fix the code that leaked a secret, the previously-exposed value is safe again.',
            answer: false,
            explain:
              'Once a value has been served in a public response, treat it as compromised and rotate it at the provider — caches, logs, and crawlers may have already captured it.',
          },
          {
            q: 'A bundle-scanning script like check-leaks.mjs can catch a secret accidentally committed to git history in an old commit.',
            answer: false,
            explain:
              'It only scans your current build output, not git history. Dedicated tools like gitleaks or GitGuardian are built for scanning commit history.',
          },
          {
            q: 'Checking response headers is just as important as checking the response body when looking for leaks.',
            answer: true,
            explain:
              'Problem 04 showed a secret leaking through a custom response header — a check that only looks at bodies would miss it entirely.',
          },
        ]}
      />
    </ProblemShell>
  )
}
