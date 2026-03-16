import type { ReactNode } from 'react'
import { Header } from '@/components/layout/Header'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[linear-gradient(135deg,#243038_0%,#36454F_45%,#4A5961_100%)] text-white">
      <Header />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-12">
        <div className="pointer-events-none absolute -left-20 top-12 h-72 w-72 rounded-full bg-[var(--color-primary)]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur">
          {children}
        </div>
      </main>
      </div>
  )
}
