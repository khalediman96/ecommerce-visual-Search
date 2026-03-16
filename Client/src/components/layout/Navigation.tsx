import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

const links = [
  { href: ROUTES.PRODUCTS, label: 'Products' },
  { href: ROUTES.CATEGORIES, label: 'Categories' },
  { href: ROUTES.VISUAL_SEARCH, label: 'Visual Search' },
  { href: ROUTES.CART, label: 'Cart' },
]

export function Navigation() {
  return (
    <nav className="flex items-center gap-5 text-sm font-medium text-white/90">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="transition-colors hover:text-[var(--color-primary)]">
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
