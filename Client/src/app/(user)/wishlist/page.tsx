'use client'

import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Heart, Search, ShoppingBag, Sparkles, Trash2 } from 'lucide-react'
import { apiClient } from '@/lib/api'
import { dummyProductCatalog, type ProductWithCategory } from '@/app/(shop)/products/dummyData'
import { formatCurrency, truncate } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types/product'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

interface ProductListPayload {
  products: ProductWithCategory[]
  total: number
  page: number
  pages: number
}

const wishlistStorageKey = 'wishlist-product-ids'
const wishlistSyncEvent = 'wishlist-change'

function readWishlistIds(): string[] {
  const saved = localStorage.getItem(wishlistStorageKey)
  if (!saved) return []

  try {
    const parsed = JSON.parse(saved)
    if (Array.isArray(parsed)) {
      return parsed.filter((value): value is string => typeof value === 'string')
    }
  } catch {
    localStorage.removeItem(wishlistStorageKey)
  }

  return []
}

function normalizeProduct(product: ProductWithCategory): Product {
  return {
    ...product,
    category: typeof product.category === 'string' ? product.category : product.category._id,
  }
}

export default function WishlistPage() {
  const addItem = useCartStore((state) => state.addItem)

  const [mounted, setMounted] = useState(false)
  const [products, setProducts] = useState<ProductWithCategory[]>(dummyProductCatalog)
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
    setWishlistIds(readWishlistIds())
  }, [])

  useEffect(() => {
    const syncWishlist = () => {
      setWishlistIds(readWishlistIds())
    }

    window.addEventListener('storage', syncWishlist)
    window.addEventListener(wishlistSyncEvent, syncWishlist)

    return () => {
      window.removeEventListener('storage', syncWishlist)
      window.removeEventListener(wishlistSyncEvent, syncWishlist)
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlistIds))
  }, [mounted, wishlistIds])

  useEffect(() => {
    let active = true

    async function fetchProducts() {
      try {
        const { data } = await apiClient.get<ApiResponse<ProductListPayload>>('/products?limit=48&page=1')
        if (!active) return

        if (data.data.products.length > 0) {
          setProducts(data.data.products)
        } else {
          setProducts(dummyProductCatalog)
        }
      } catch (err) {
        if (!active) return
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message ?? 'Unable to load products for wishlist.')
        } else {
          setError('Unable to load products for wishlist.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void fetchProducts()

    return () => {
      active = false
    }
  }, [])

  const wishlistProducts = useMemo(() => {
    const map = new Map(products.map((product) => [product._id, product]))
    const fallbackMap = new Map(dummyProductCatalog.map((product) => [product._id, product]))

    return wishlistIds
      .map((id) => map.get(id) ?? fallbackMap.get(id))
      .filter((product): product is ProductWithCategory => Boolean(product))
      .filter((product) => {
        if (!search.trim()) return true
        return product.name.toLowerCase().includes(search.trim().toLowerCase())
      })
  }, [products, wishlistIds, search])

  const recommendedProducts = useMemo(() => {
    const source = products.length > 0 ? products : dummyProductCatalog
    return source.filter((product) => !wishlistIds.includes(product._id)).slice(0, 6)
  }, [products, wishlistIds])

  const wishlistValue = useMemo(() => {
    return wishlistProducts.reduce((sum, product) => sum + product.price, 0)
  }, [wishlistProducts])

  const toggleWishlist = (productId: string) => {
    setWishlistIds((current) => {
      if (current.includes(productId)) {
        return current.filter((id) => id !== productId)
      }
      return [productId, ...current]
    })
  }

  if (!mounted) {
    return <p className="text-sm text-white/70">Loading wishlist...</p>
  }

  return (
    <section className="ecom-page space-y-8">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,360px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Saved Collection</p>
            <h1 className="mt-2 text-3xl font-black text-white">Wishlist</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Keep your favorite finds close, compare them later, and move the best ones into your cart when ready.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Saved Items</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Heart className="h-5 w-5 text-[var(--color-primary)]" />
                {wishlistProducts.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Saved Value</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Sparkles className="h-5 w-5 text-[var(--color-primary)]" />
                {formatCurrency(wishlistValue)}
              </p>
            </div>
          </div>
        </div>
      </header>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      {loading ? <p className="text-xs text-white/60">Refreshing wishlist inventory...</p> : null}

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <label className="block">
          <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
            <Search className="h-4 w-4 text-[var(--color-primary)]" />
            Search saved items
          </span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search saved items"
            className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
          />
        </label>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--color-primary)]">
            <Heart className="h-6 w-6" />
          </p>
          <p className="mt-4 text-sm text-white/80">No saved items yet. Add products from quick picks below.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistProducts.map((product) => (
            <article key={product._id} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
              {product.images?.[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={product.images[0]} alt={product.name} className="mb-3 h-40 w-full rounded-xl object-cover" />
              ) : (
                <div className="mb-3 h-40 w-full rounded-xl bg-[linear-gradient(120deg,#8A9A5B2b,#ffffff12)]" />
              )}

              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                <Heart className="h-3.5 w-3.5" />
                Saved item
              </p>
              <h2 className="text-lg font-extrabold text-white">{product.name}</h2>
              <p className="mt-1 text-sm text-white/75">{truncate(product.description, 90)}</p>
              <p className="mt-3 text-sm font-bold text-white">{formatCurrency(product.price)}</p>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => addItem(normalizeProduct(product), 1)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-xs font-bold text-[var(--color-surface)]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product._id)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-xs font-bold text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <div>
          <h2 className="text-xl font-extrabold text-white">Quick Picks</h2>
          <p className="mt-1 text-sm text-white/70">Fresh suggestions you can save for later without losing momentum.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {recommendedProducts.map((product) => (
            <article key={product._id} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-sm font-semibold text-white">{product.name}</p>
              <p className="mt-1 text-xs text-white/75">{formatCurrency(product.price)}</p>
              <button
                type="button"
                onClick={() => toggleWishlist(product._id)}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-bold text-white transition hover:border-[var(--color-primary)]"
              >
                <Heart className="h-3.5 w-3.5" />
                Save to wishlist
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
