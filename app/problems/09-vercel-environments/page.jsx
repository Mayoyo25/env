import ProblemShell from '@/components/ProblemShell'
import Callout from '@/components/Callout'
import CodeBlock from '@/components/CodeBlock'
import Badge from '@/components/Badge'
import Checklist from '@/components/Checklist'
import { getProblem } from '@/lib/problems'

const meta = getProblem('09-vercel-environments')

export default function Page() {
  return (
    <ProblemShell
      slug={meta.slug}
      order={meta.order}
      title={meta.title}
      risk={meta.risk}
      concepts={meta.concepts}
      learn="Everything on this page is a deployment-platform concern, layered on top of everything Next.js itself does. Vercel decides which variables exist in which deployment, who inside your team can see the value, and how large a single variable is allowed to be."
    >
      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Three (or more) environments, three sets of values
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <EnvCard
            name="Production"
            tone="public"
            desc="Applied to the deployment created by pushing to your production branch (usually main) or running vercel --prod."
          />
          <EnvCard
            name="Preview"
            tone="info"
            desc="Applied to deployments from any other branch. Can be scoped to all preview branches or overridden per-branch."
          />
          <EnvCard
            name="Development"
            tone="warning"
            desc="Used by vercel dev, or pulled into a local .env file with vercel env pull for next dev."
          />
        </div>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          A branch-specific Preview override replaces the general Preview value only for that
          branch — you don&apos;t need to duplicate every variable per branch, only the ones
          that differ.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          &quot;Encrypted at rest&quot; is not the same as &quot;hidden from your team&quot;
        </h2>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          By default, environment variables on Vercel are encrypted at rest but remain visible —
          value and all — to anyone with access to the project in the dashboard. For a genuine
          secret, that&apos;s often more exposure than you want, especially on a larger team.
        </p>
        <Callout kind="info" title="Sensitive environment variables">
          Vercel also offers a <strong>Sensitive</strong> flag: once you save a value with it
          enabled, that value can no longer be read back through the dashboard or the CLI by
          anyone, including project owners. It&apos;s still decrypted and available to your app at
          build time and runtime — the restriction is purely on who can view the raw value
          afterward. It&apos;s only available for Preview, Production, and custom environments,
          not Development.
        </Callout>
      </section>

      <Callout kind="error" title="A real incident worth knowing about">
        In April 2026, a compromised third-party integration led to unauthorized access to a
        subset of Vercel customer environment variables that had not been marked{' '}
        <strong>Sensitive</strong>. Vercel asked affected customers to rotate those credentials and
        pointed to the Sensitive Environment Variables feature as the way to prevent a repeat.
        The lesson generalizes past this one incident: &quot;encrypted at rest&quot; protects
        against someone reading your database directly. It does nothing to stop a compromised
        integration, a leaked dashboard session, or a careless teammate from reading a plaintext
        value they were never meant to see. If a variable is a real secret, mark it Sensitive.
      </Callout>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Local development
        </h2>
        <CodeBlock filename="terminal">
{`# pull this project's Development environment variables into .env
vercel env pull

# or let \`vercel dev\` load them into memory automatically
vercel dev`}
        </CodeBlock>
        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
          This project doesn&apos;t assume you&apos;re using Vercel CLI —{' '}
          <code className="font-mono">.env.local.example</code> works the same way with plain{' '}
          <code className="font-mono">next dev</code>. Both approaches land in the same place:
          a local <code className="font-mono">.env*</code> file that never gets committed.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-sans text-base font-semibold text-[var(--color-ink)]">
          Size limits, recapped
        </h2>
        <ul className="space-y-1.5 text-sm text-[var(--color-ink-muted)]">
          <li>• 64KB total per deployment, across every variable combined, for standard runtimes.</li>
          <li>• No single variable may itself exceed that 64KB total.</li>
          <li>• Edge Functions and Edge middleware are limited to 5KB per individual variable — see Problem 04.</li>
        </ul>
      </section>

      <Checklist
        items={[
          {
            q: 'By default, any teammate with access to a Vercel project can view an environment variable’s raw value in the dashboard.',
            answer: true,
            explain:
              'Values are encrypted at rest but decrypted for display to anyone with project access — unless the variable is marked Sensitive.',
          },
          {
            q: 'A Sensitive environment variable is unavailable to your app at runtime.',
            answer: false,
            explain:
              'Sensitive only restricts who can read the value back afterward through the dashboard or CLI — your build and running app still receive the real value.',
          },
          {
            q: 'Preview environment variables always apply identically to every non-production branch.',
            answer: false,
            explain:
              'You can add a branch-specific override that replaces the general Preview value only for that branch, without touching the rest.',
          },
        ]}
      />
    </ProblemShell>
  )
}

function EnvCard({ name, desc, tone }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4">
      <Badge tone={tone}>{name}</Badge>
      <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">{desc}</p>
    </div>
  )
}
