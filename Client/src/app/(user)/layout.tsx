 'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, Package, Settings, UserRound } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/utils'

const userLinks = [
  { href: ROUTES.PROFILE, label: 'Profile', icon: UserRound },
  { href: ROUTES.SETTINGS, label: 'Settings', icon: Settings },
  { href: ROUTES.WISHLIST, label: 'Wishlist', icon: Heart },
  { href: ROUTES.ORDERS, label: 'Orders', icon: Package },
]

export default function UserLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#36454F_0%,#2E3B43_55%,#243038_100%)] text-white">
      <Header />
      <main className="mx-auto w-full max-w-[95%] px-5 py-10 md:px-8">
        <div className="ecom-shell">
          <div className="ecom-content-frame">
            <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
              <aside className="h-fit self-start rounded-[26px] border border-white/15 bg-[linear-gradient(160deg,#2A363D_0%,#34434C_45%,#2B3941_100%)] p-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
                <div className="mb-4 flex min-h-[118px] flex-col justify-center rounded-2xl border border-white/10 bg-black/15 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">User Area</p>
                  <h2 className="mt-2 text-lg font-extrabold text-white">Account Navigation</h2>
                  <p className="mt-1 text-sm text-white/70">Move between your profile, settings, saved items, and order history.</p>
                </div>

                <nav className="space-y-2">
                  {userLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'flex min-h-[52px] items-center justify-between rounded-xl border px-3 py-3 text-sm font-semibold transition',
                        pathname === link.href
                          ? 'border-[var(--color-primary)] bg-[linear-gradient(145deg,rgba(138,154,91,0.18)_0%,rgba(255,255,255,0.06)_100%)] text-[var(--color-primary)] shadow-[0_0_0_1px_rgba(138,154,91,0.2)]'
                          : 'border-white/15 bg-white/5 text-white hover:border-[var(--color-primary)] hover:bg-white/10 hover:text-[var(--color-primary)]'
                      )}
                    >
                      <span className="inline-flex items-center gap-2">
                        <link.icon className="h-4 w-4" />
                        {link.label}
                      </span>
                      <span className="text-white/45">&gt;</span>
                    </Link>
                  ))}
                </nav>
              </aside>

              <section className="min-w-0">{children}</section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
