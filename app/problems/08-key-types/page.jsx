import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import Badge from '@/components/Badge'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'

const meta = getProblem('08-key-types')

const KEYS = [
  {
    provider: 'Stripe',
    public: { name: 'Publishable key', prefix: 'pk_', use: 'Client-side Stripe.js, Payment Element' },
    secret: { name: 'Secret key', prefix: 'sk_', use: 'Creating charges, refunds, reading customer data' },
  },
  {
    provider: 'Supabase',
    public: { name: 'anon key', prefix: 'eyJ… (JWT)', use: 'Client SDK calls, subject to Row Level Security' },
    secret: { name: 'service_role key', prefix: 'eyJ… (JWT)', use: 'Server-side admin access, bypasses RLS entirely' },
  },
  {
    provider: 'OpenAI / Anthropic',
    public: { name: '— no public variant —', prefix: '—', use: 'These providers do not offer a browser-safe key' },
    secret: { name: 'API key', prefix: 'sk-…', use: 'Always called from your server; billed per request' },
  },
  {
    provider: 'Firebase (Web)',
    public: { name: 'Web app config (apiKey, etc.)', prefix: '—', use: 'Identifies your project; safety comes from Firebase Security Rules, not secrecy' },
    secret: { name: 'Service account JSON', prefix: '—', use: 'Admin SDK on a server; full read/write, no rule enforcement' },
  },
  {
    provider: 'Google Maps',
    public: { name: 'Browser key', prefix: '—', use: 'Must be restricted by HTTP referrer in Google Cloud Console' },
    secret: { name: 'Server key', prefix: '—', use: 'Restricted by IP address, used from backend services' },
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
      learn="Not every credential is a secret in the same way. Some providers hand you a key that is designed to sit in browser JavaScript, protected by other mechanisms entirely. Confusing the two categories causes real incidents in both directions."
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          A field guide, provider by provider
        </h2>
        <div className="overflow-x-auto rounded-lg border border-[var(--color-border)]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-panel-raised)]">
                <th className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide text-[var(--color-ink-muted)]">
                  Provider
                </th>
                <th className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide text-[var(--color-public)]">
                  Designed to be public
                </th>
                <th className="px-4 py-2.5 font-mono text-xs uppercase tracking-wide text-[var(--color-danger)]">
                  Must stay server-only
                </th>
              </tr>
            </thead>
            <tbody>
              {KEYS.map((row) => (
                <tr key={row.provider} className="border-b border-[var(--color-border-soft)] last:border-0">
                  <td className="px-4 py-3 align-top font-medium text-[var(--color-ink)]">
                    {row.provider}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="font-mono text-[13px] text-[var(--color-ink)]/90">
                      {row.public.name}{' '}
                      {row.public.prefix !== '—' ? (
                        <span className="text-[var(--color-ink-faint)]">({row.public.prefix})</span>
                      ) : null}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--color-ink-muted)]">{row.public.use}</div>
                  </td>
                  <td className="px-4 py-3 align-top">
                    <div className="font-mono text-[13px] text-[var(--color-ink)]/90">
                      {row.secret.name}{' '}
                      {row.secret.prefix !== '—' ? (
                        <span className="text-[var(--color-ink-faint)]">({row.secret.prefix})</span>
                      ) : null}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--color-ink-muted)]">{row.secret.use}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Callout kind="info" title="Public doesn't mean unprotected">
        A Stripe publishable key, a Supabase anon key, and a Firebase web config are all meant to
        travel to the browser. Their safety comes from a <em>different</em> layer: Stripe
        publishable keys can only create tokens, never move money; Supabase&apos;s anon key is
        constrained by Row Level Security policies you write; Firebase relies on its Security
        Rules. Exposing the key isn&apos;t the mistake — skipping the layer that constrains it
        is.
      </Callout>

      <Callout kind="error" title="The common AI-app mistake">
        A very common pattern in vibe-coded AI apps: calling{' '}
        <code className="font-mono">OPENAI_API_KEY</code> directly from client-side code
        &quot;just to get it working,&quot; often by prefixing it{' '}
        <code className="font-mono">NEXT_PUBLIC_OPENAI_API_KEY</code> to make the error go away.
        OpenAI and Anthropic don&apos;t offer a restricted, browser-safe key at all — there is
        no publishable-key equivalent. Every request to those APIs has to originate from your own
        server (a Route Handler or Server Action), which can enforce your own rate limits, auth,
        and usage caps before spending your quota.
      </Callout>

      <Checklist
        items={[
          {
            q: 'A key being safe to expose in the browser always means the provider considers it non-sensitive.',
            answer: false,
            explain:
              'It means the provider designed a separate enforcement layer (RLS policies, restricted permissions, security rules, domain/IP restriction) so that exposure alone isn’t enough to cause harm — that layer still has to be configured correctly.',
          },
          {
            q: 'OpenAI and Anthropic offer a publishable-style key meant for direct browser use.',
            answer: false,
            explain:
              'Neither provider offers a browser-safe key. Calls to their APIs should always originate from your server.',
          },
          {
            q: 'A Supabase service_role key is safe to use in a Client Component as long as it’s not prefixed with NEXT_PUBLIC_.',
            answer: false,
            explain:
              'Leaving off the prefix keeps it out of the client bundle by default, but the service_role key bypasses Row Level Security entirely — it should never be reachable from any code path a browser could trigger, and belongs only in trusted server environments.',
          },
        ]}
      />
    </ProblemShell>
  )
}
