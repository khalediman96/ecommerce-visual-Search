import Link from 'next/link'

const links = [
  { href: '/products', label: 'Products' },
  { href: '/categories', label: 'Categories' },
  { href: '/visual-search', label: 'Visual Search' },
  { href: '/orders', label: 'My Orders' },
  { href: '/wishlist', label: 'Wishlist' },
]

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-surface text-white p-4">
      <nav className="flex flex-col gap-2">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className="px-3 py-2 rounded hover:bg-primary transition-colors">
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
