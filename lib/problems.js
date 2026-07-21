// Central registry of every "problem" route in the playground.
// No secret VALUES live here — only metadata used to render navigation,
// so this file is safe to import from client or server components.

export const problems = [
  {
    slug: '01-public-vs-secret',
    order: 1,
    title: 'Public vs. secret variables',
    short: 'The baseline: what NEXT_PUBLIC_ actually does, and what it doesn’t.',
    risk: 'info',
    concepts: ['NEXT_PUBLIC_ prefix', 'Server Components', 'build-time inlining'],
  },
  {
    slug: '02-client-component-leak',
    order: 2,
    title: 'The Client Component prop leak',
    short: 'A secret can’t be read in a Client Component — unless you hand it one.',
    risk: 'danger',
    concepts: ['"use client"', 'props serialization', 'RSC payload'],
  },
  {
    slug: '03-route-handlers',
    order: 3,
    title: 'Route Handlers (API routes)',
    short: 'Server-only code, but the JSON you return is still public.',
    risk: 'danger',
    concepts: ['Route Handlers', 'response bodies', 'network tab'],
  },
  {
    slug: '04-middleware',
    order: 4,
    title: 'Middleware & the Edge runtime',
    short: 'Middleware runs before your app — and has its own rules.',
    risk: 'warning',
    concepts: ['Edge runtime', 'response headers', '5KB per-variable limit'],
  },
  {
    slug: '05-server-actions',
    order: 5,
    title: 'Server Actions',
    short: 'Functions that look local but run on the server — mind the return value.',
    risk: 'danger',
    concepts: ['"use server"', 'action return values', 'form submissions'],
  },
  {
    slug: '06-ssr-misconception',
    order: 6,
    title: '"SSR is not an API"',
    short: 'Rendering on the server still means shipping HTML to the browser.',
    risk: 'danger',
    concepts: ['Server Components', 'rendered HTML', 'view-source'],
  },
  {
    slug: '07-build-time-vs-runtime',
    order: 7,
    title: 'Build time vs. runtime',
    short: 'Why NEXT_PUBLIC_ values get frozen — and how to avoid it.',
    risk: 'info',
    concepts: ['next build', 'dynamic rendering', 'Docker image promotion'],
  },
  {
    slug: '08-key-types',
    order: 8,
    title: 'Publishable vs. secret API keys',
    short: 'Not every key is a secret. Knowing which is which matters.',
    risk: 'info',
    concepts: ['Stripe', 'Supabase', 'OpenAI', 'Firebase'],
  },
  {
    slug: '09-vercel-environments',
    order: 9,
    title: 'Vercel environments',
    short: 'Production, Preview, Development — and who can see what.',
    risk: 'info',
    concepts: ['vercel env pull', 'encrypted at rest', 'branch overrides'],
  },
  {
    slug: '10-inspect-like-a-pro',
    order: 10,
    title: 'Inspect it yourself',
    short: 'A field guide to finding leaks with nothing but DevTools and curl.',
    risk: 'safe',
    concepts: ['View Source', 'Network tab', 'curl', 'bundle grep'],
  },
]

export function getProblem(slug) {
  return problems.find((p) => p.slug === slug)
}

export function getAdjacentProblems(slug) {
  const index = problems.findIndex((p) => p.slug === slug)
  return {
    prev: index > 0 ? problems[index - 1] : null,
    next: index >= 0 && index < problems.length - 1 ? problems[index + 1] : null,
  }
}
