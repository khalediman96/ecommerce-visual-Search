'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { ArrowRight, Layers3, Search, Shapes, Sparkles } from 'lucide-react'
import { apiClient } from '@/lib/api'
import { ROUTES } from '@/lib/constants'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

interface CategoryListItem {
  _id: string
  name: string
  slug: string
  description?: string
  image?: string
}

const dummyCategories: CategoryListItem[] = [
  {
    _id: 'demo-cat-sneakers',
    name: 'Sneakers',
    slug: 'sneakers',
    description: 'Street-ready runners, retro lows, and comfort-first daily pairs.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
  },
  {
    _id: 'demo-cat-apparel',
    name: 'Apparel',
    slug: 'apparel',
    description: 'Modern wardrobe staples built around comfort, layering, and versatility.',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80',
  },
  {
    _id: 'demo-cat-electronics',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Audio, wearables, and smart essentials tuned for everyday routines.',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80',
  },
  {
    _id: 'demo-cat-home',
    name: 'Home Decor',
    slug: 'home-decor',
    description: 'Ambient lighting, texture-rich accents, and curated visual warmth.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    _id: 'demo-cat-accessories',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Utility-led details from bags and watches to compact carry essentials.',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80',
  },
  {
    _id: 'demo-cat-outdoor',
    name: 'Outdoor Gear',
    slug: 'outdoor-gear',
    description: 'Weather-ready layers and functional equipment for active exploration.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryListItem[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function fetchCategories() {
      try {
        const { data } = await apiClient.get<ApiResponse<CategoryListItem[]>>('/categories')
        if (!active) return

        if (data.data.length > 0) {
          setCategories(data.data)
        } else {
          setCategories(dummyCategories)
        }
      } catch (err) {
        if (!active) return
        setCategories(dummyCategories)
        setError(null)
      } finally {
        if (active) setLoading(false)
      }
    }

    void fetchCategories()

    return () => {
      active = false
    }
  }, [])

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return categories

    return categories.filter((category) => {
      return (
        category.name.toLowerCase().includes(query) ||
        category.slug.toLowerCase().includes(query) ||
        category.description?.toLowerCase().includes(query)
      )
    })
  }, [categories, search])

  const featuredCount = filteredCategories.filter((category) => Boolean(category.image)).length

  return (
    <section className="ecom-page space-y-8">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,420px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Catalog Structure</p>
            <h1 className="mt-2 text-3xl font-black text-white">Categories</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Explore curated shopping lanes and jump directly into filtered product collections.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Visible Categories</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Layers3 className="h-5 w-5 text-[var(--color-primary)]" />
                {filteredCategories.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Featured Visuals</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Sparkles className="h-5 w-5 text-[var(--color-primary)]" />
                {featuredCount}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <label className="block">
          <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
            <Search className="h-4 w-4 text-[var(--color-primary)]" />
            Search categories
          </span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search categories"
            className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-primary)]"
          />
        </label>
      </div>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      {loading ? (
        <p className="text-sm text-white/70">Loading categories...</p>
      ) : filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/80">
          No categories match your search.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category) => (
            <article key={category._id} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
              {category.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={category.image} alt={category.name} className="mb-3 h-40 w-full rounded-xl object-cover" />
              ) : (
                <div className="mb-3 h-40 w-full rounded-xl bg-[linear-gradient(120deg,#8A9A5B30,#ffffff0f)]" />
              )}

              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/15 px-3 py-1 text-xs uppercase tracking-[0.12em] text-[var(--color-primary)]">
                <Shapes className="h-3.5 w-3.5" />
                {category.slug}
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-white">{category.name}</h2>
              <p className="mt-2 text-sm text-white/75">
                {category.description ?? 'Curated picks designed to help shoppers find exactly what they need.'}
              </p>

              <Link
                href={`${ROUTES.PRODUCTS}?category=${category._id}`}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-xs font-bold text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                View products
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
