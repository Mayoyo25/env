import './globals.css'
import TopBar from '@/components/TopBar'
import Nav from '@/components/Nav'

export const metadata = {
  title: 'env.inspector — environment variables playground',
  description:
    'A hands-on Next.js playground for understanding how environment variables behave across Server Components, Client Components, Route Handlers, Middleware, and Server Actions.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TopBar />
        <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 sm:px-6">
          <aside className="hidden w-56 shrink-0 lg:block">
            <div className="sticky top-20">
              <Nav />
            </div>
          </aside>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
        <footer className="border-t border-[var(--color-border)] py-8">
          <div className="mx-auto max-w-6xl px-4 text-center font-mono text-xs text-[var(--color-ink-faint)] sm:px-6">
            All secrets on this site are fake demo values. Don&apos;t reuse them anywhere real.
          </div>
        </footer>
      </body>
    </html>
  )
}
