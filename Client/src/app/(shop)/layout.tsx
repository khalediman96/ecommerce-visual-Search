import type { ReactNode } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#36454F_0%,#2E3B43_55%,#243038_100%)] text-white">
      <Header />
      <main className="mx-auto w-full max-w-[95%] px-5 py-10 md:px-8">
        <div className="ecom-shell">
          <div className="ecom-content-frame">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
