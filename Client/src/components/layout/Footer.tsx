import Link from 'next/link'
import { APP_NAME, ROUTES } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[var(--color-surface)] text-white/75">
      <div className="mx-auto flex max-w-[95%] flex-col gap-4 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link href={ROUTES.PRODUCTS} className="transition-colors hover:text-[var(--color-primary)]">
            Shop
          </Link>
          <Link href={ROUTES.VISUAL_SEARCH} className="transition-colors hover:text-[var(--color-primary)]">
            Visual Search
          </Link>
          <Link href={ROUTES.SETTINGS} className="transition-colors hover:text-[var(--color-primary)]">
            Settings
          </Link>
        </div>
      </div>
    </footer>
  )
}
