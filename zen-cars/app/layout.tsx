import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Zen Cars',
  description: 'Quiet facts. Clear choices.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-brand-bg text-brand-ink">
        <header className="sticky top-0 z-40 border-b border-brand-line bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-7 w-7 rounded-lg border border-brand-line bg-white shadow-sm" aria-hidden />
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg tracking-tight text-brand-ink">ZenCars</span>
                <span className="text-[11px] uppercase tracking-wide text-brand-slate">Quiet facts. Clear choices.</span>
              </div>
            </div>
            <nav className="hidden gap-6 text-sm text-brand-slate md:flex">
              <a className="hover:text-brand-blue" href="/">Home</a>
              <a className="hover:text-brand-blue" href="/about">About</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-brand-line bg-white/60">
          <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-brand-slate">
            <div className="mb-2">© {new Date().getFullYear()} ZenCars. All rights reserved.</div>
            <div className="text-xs">Made with quiet design. No cookies, no trackers.</div>
          </div>
        </footer>
      </body>
    </html>
  )
}
