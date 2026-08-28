import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import InspectSteps from '@/components/InspectSteps'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'
import HeadersDemo from './HeadersDemo'

const meta = getProblem('04-middleware')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn="Code that runs before your app still runs somewhere, and what it attaches to a request or response is just as public as a page body — headers included."
    >
      <Callout kind="info" title="Naming update in Next.js 16">
        This project is pinned to Next.js 16.2.10, where{' '}
        <code className="font-mono">middleware.js</code> has been renamed to{' '}
        <code className="font-mono">proxy.js</code> (and the exported{' '}
        <code className="font-mono">middleware</code> function to{' '}
        <code className="font-mono">proxy</code>) to make the network boundary explicit.{' '}
        <code className="font-mono">proxy.js</code> always runs on the Node.js runtime and that
        can&apos;t be configured away. The old <code className="font-mono">middleware.js</code>{' '}
        file still works for Edge-runtime use cases, but is deprecated — if you&apos;re
        following an older tutorial that uses <code className="font-mono">middleware.ts</code> and{' '}
        <code className="font-mono">runtime: &apos;edge&apos;</code>, that&apos;s why it looks
        different from what ships here.
      </Callout>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Live demo: response headers set in proxy.js
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Every request to <code className="font-mono">/api/middleware-demo</code> passes through{' '}
          <code className="font-mono">proxy.js</code> first, which attaches a few response headers
          before the Route Handler&apos;s own response continues on.
        </p>
        <HeadersDemo />
        <CodeBlock filename="proxy.js">
{`export function proxy(request) {
  if (request.nextUrl.pathname === '/api/middleware-demo') {
    const response = NextResponse.next()

    // SAFE — non-sensitive
    response.headers.set('x-demo-site-name', process.env.NEXT_PUBLIC_SITE_NAME)

    // DANGER — a response header is exactly as public as a response body
    response.headers.set('x-demo-danger-leak', process.env.STRIPE_SECRET_KEY)

    return response
  }
  return NextResponse.next()
}`}
        </CodeBlock>
      </section>

      <Callout kind="warn" title="The Edge runtime, if you do reach for it">
        Route Handlers and (legacy) Edge middleware can still opt into{' '}
        <code className="font-mono">runtime: &apos;edge&apos;</code>. Vercel caps environment
        variables at 64KB total per deployment, but Edge Functions and Edge middleware are
        limited to <strong>5KB per individual variable</strong> — large JWTs, certificates, or
        bundled service-account JSON can quietly hit that ceiling in a way they never would in
        the Node.js runtime.
      </Callout>

      <InspectSteps
        steps={[
          <>
            Click &quot;Fetch &amp; inspect headers&quot; above, then open DevTools →{' '}
            <strong>Network</strong> → select the <code className="font-mono">middleware-demo</code>{' '}
            request → <strong>Headers</strong>. You&apos;ll see all three custom headers listed
            as plain response headers.
          </>,
          <>
            From a terminal once deployed:{' '}
            <code className="font-mono">curl -I https://env-inspector-zeta.vercel.app/api/middleware-demo</code>{' '}
            shows the same headers with zero JavaScript involved — headers are metadata on the
            HTTP response, not something a browser adds.
          </>,
          <>
            Notice what <em>isn&apos;t</em> here: request headers your own proxy reads (like{' '}
            <code className="font-mono">authorization</code>) are never sent back to the client
            unless code explicitly copies them onto the response, same rule as everything else in
            this project.
          </>,
        ]}
      />

      <Checklist
        items={[
          {
            q: 'proxy.js (Next.js 16’s renamed middleware.js) always runs on the Node.js runtime.',
            answer: true,
            explain:
              'This is a Next.js 16 change: proxy.js cannot opt into the Edge runtime. The older middleware.js file still can, via runtime: \'edge\', but is deprecated.',
          },
          {
            q: 'A value set with response.headers.set() in proxy.js is only visible to your own server code.',
            answer: false,
            explain:
              'Response headers travel with the HTTP response to whoever made the request — visible in DevTools, curl -I, and any intermediary on the network path.',
          },
          {
            q: 'The Edge runtime’s 5KB-per-variable limit applies to every environment variable in a Vercel project.',
            answer: false,
            explain:
              'It applies specifically to code running on the Edge runtime (Edge Functions, Edge middleware). The Node.js runtime supports up to 64KB total per deployment.',
          },
        ]}
      />
    </ProblemShell>
  )
}
