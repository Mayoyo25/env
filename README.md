# env.inspector

A hands-on Next.js (App Router, JavaScript) playground for understanding how environment
variables actually behave — across Server Components, Client Components, Route Handlers,
Middleware/`proxy.js`, and Server Actions — and how to verify what's really exposed, yourself.

Built for developers who've picked up Next.js or a similar framework quickly (AI tools, bootcamps,
"vibe coding") and never got a straight answer to: *if I put a value in `.env`, is it actually
secret?*

**The short version:** every environment variable in Next.js is server-only by default. The
`NEXT_PUBLIC_` prefix is not a security feature — it's an opt-in flag that tells the build step
"inline this into the browser bundle." Everything else about whether a value stays private
depends on what your code returns, renders, or sends, not on where the variable is declared.

## What's inside

Ten routes under `/problems`, each with:

- **Notes** — the concept, and often a deliberately broken version so you can see the failure
  before the fix.
- **A live demo** — real Server Components, Route Handlers, `proxy.js`, and Server Actions running
  in this app, not a slideshow.
- **"Verify it yourself" steps** — the exact DevTools panel, `curl` command, or search to run to
  confirm the claim independently.
- **A self-check** — a handful of true/false questions with explanations, to close the loop.

| # | Route | Covers |
|---|-------|--------|
| 01 | `/problems/01-public-vs-secret` | The baseline: `NEXT_PUBLIC_` vs server-only, build-time inlining |
| 02 | `/problems/02-client-component-leak` | Why passing a secret as a prop leaks it, even from `"use client"` |
| 03 | `/problems/03-route-handlers` | Route Handlers run server-side, but responses are public HTTP |
| 04 | `/problems/04-middleware` | `proxy.js` (Next.js 16's renamed `middleware.js`), response headers, Edge limits |
| 05 | `/problems/05-server-actions` | Server Actions look like function calls but are network calls |
| 06 | `/problems/06-ssr-misconception` | "SSR is not an API" — a real, staged leak into rendered HTML |
| 07 | `/problems/07-build-time-vs-runtime` | Build-time freezing, `connection()`, dynamic lookups |
| 08 | `/problems/08-key-types` | Publishable vs secret keys across Stripe, Supabase, OpenAI, Firebase |
| 09 | `/problems/09-vercel-environments` | Production/Preview/Development, Sensitive variables, a real incident |
| 10 | `/problems/10-inspect-like-a-pro` | Every inspection technique in one place, plus an automated check |

## Getting started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Every value in `.env.local.example` is a fake demo credential.** They exist so the leaks in this
project are real, searchable, and unambiguous — never reuse them, and never put a real credential
into a project meant to demonstrate how credentials leak.

## Verifying there are no accidental leaks

```bash
npm run verify
# equivalent to: next build && node scripts/check-leaks.mjs
```

This builds the app and scans everything under `.next/static` — the exact files shipped to the
browser — for the demo secrets. It's a real, working example of the pattern described in Problem
10: don't just eyeball your code, grep the actual build output.

## Deploying to Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Import it in the [Vercel dashboard](https://vercel.com/new).
3. Add the variables from `.env.local.example` under **Project Settings → Environment Variables**
   — set the public ones as normal, and mark the server-only ones as **Sensitive** (see Problem 09
   for why that toggle matters).
4. Deploy. Problems 03, 04, and 05 all make real HTTP requests to your own deployment once it's
   live — try hitting `/api/leak-secret` or `/api/middleware-demo` with `curl` against your
   production URL to see the same leaks outside of DevTools entirely.

## Project structure

```
app/
  layout.jsx              root layout, fonts, nav shell
  page.jsx                home — navigation index + quick primer
  api/                    Route Handlers used by the demos (Problem 03, 04)
  problems/
    01-public-vs-secret/
    02-client-component-leak/
    ...
components/               shared UI: Badge, Callout, CodeBlock, ValueCard,
                           InspectSteps, Checklist, ProblemShell, Nav, TopBar
lib/
  problems.js              registry of problem metadata (no secret values)
  format.js                mask() helper for showing partial values safely
proxy.js                   Next.js 16's renamed middleware.js (Problem 04)
scripts/check-leaks.mjs    automated post-build secret scanner (Problem 10)
.env.local.example         copy to .env.local — every value is a fake demo credential
```

## Contributing

This is meant to become a public reference other people can learn from and extend. A few ground
rules if you're adding a problem:

- Keep the four-part shape: notes, live demo, "verify it yourself" steps, self-check.
- Any "bad" example must be clearly labeled as a danger pattern (see `risk: 'danger'` in
  `lib/problems.js`) and paired with the fixed version.
- Never introduce a real credential, even as a placeholder — invent an obviously fake one, the
  way the existing `.env.local.example` does.
- Stick to plain JavaScript/JSX — this project is deliberately scoped to environment variable
  behavior, not TypeScript vs. JavaScript.

## Why JavaScript, not TypeScript

Not a statement about which is better — this project is scoped narrowly to environment variable
behavior, and JS keeps every example focused on that instead of type annotations.
