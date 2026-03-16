'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import axios from 'axios'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { Boxes, Check, ChevronDown, Filter, Heart, Search, ShoppingCart, Sparkles, Tag } from 'lucide-react'
import { apiClient } from '@/lib/api'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { formatCurrency, truncate } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types/product'
import { dummyCategoryOptions, dummyProductCatalog, type CategoryListItem, type ProductWithCategory } from './dummyData'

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

type ProductSortValue = 'relevance' | 'price-low' | 'price-high' | 'newest'

const productSortOptions: Array<{ value: ProductSortValue; label: string }> = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
]

const wishlistStorageKey = 'wishlist-product-ids'
const wishlistSyncEvent = 'wishlist-change'

function normalizeProduct(product: ProductWithCategory): Product {
  return {
    ...product,
    category: typeof product.category === 'string' ? product.category : product.category._id,
  }
}

function categoryName(category: ProductWithCategory['category']) {
  if (typeof category === 'string') return 'Uncategorized'
  return category.name
}

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const addItem = useCartStore((state) => state.addItem)

  const [products, setProducts] = useState<ProductWithCategory[]>([])
  const [categories, setCategories] = useState<CategoryListItem[]>([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState<ProductSortValue>('relevance')
  const [page, setPage] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showDummyProducts, setShowDummyProducts] = useState(false)
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [wishlistAnimationIds, setWishlistAnimationIds] = useState<string[]>([])
  const [wishlistReady, setWishlistReady] = useState(false)

  useEffect(() => {
    setWishlistReady(true)
    const savedWishlist = localStorage.getItem(wishlistStorageKey)
    if (!savedWishlist) return

    try {
      const parsed = JSON.parse(savedWishlist)
      if (Array.isArray(parsed)) {
        setWishlistIds(parsed.filter((value): value is string => typeof value === 'string'))
      }
    } catch {
      localStorage.removeItem(wishlistStorageKey)
    }
  }, [])

  useEffect(() => {
    if (!wishlistReady) return
    localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlistIds))

    window.dispatchEvent(new Event(wishlistSyncEvent))
  }, [wishlistIds, wishlistReady])

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category')
    const searchFromUrl = searchParams.get('search')

    if (categoryFromUrl) setSelectedCategory(categoryFromUrl)
    if (searchFromUrl) setSearch(searchFromUrl)
  }, [searchParams])

  useEffect(() => {
    let active = true

    async function fetchCategories() {
      try {
        const { data } = await apiClient.get<ApiResponse<CategoryListItem[]>>('/categories')
        if (!active) return

        if (data.data.length > 0) {
          setCategories(data.data)
        } else {
          setCategories(dummyCategoryOptions)
        }
      } catch {
        if (active) setCategories(dummyCategoryOptions)
      }
    }

    void fetchCategories()

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true

    setLoading(true)
    setError(null)

    const timer = window.setTimeout(async () => {
      const noFiltersActive = !search.trim() && selectedCategory === 'all' && !minPrice.trim() && !maxPrice.trim()

      try {
        const params = new URLSearchParams()
        params.set('limit', '12')
        params.set('page', String(page))
        if (search.trim()) params.set('search', search.trim())
        if (selectedCategory !== 'all') params.set('category', selectedCategory)
        if (minPrice.trim()) params.set('minPrice', minPrice.trim())
        if (maxPrice.trim()) params.set('maxPrice', maxPrice.trim())

        const { data } = await apiClient.get<ApiResponse<ProductListPayload>>(`/products?${params.toString()}`)

        if (!active) return

        if (data.data.total === 0 && noFiltersActive) {
          setShowDummyProducts(true)
          setProducts([])
          setTotalProducts(dummyProductCatalog.length)
          setTotalPages(1)
        } else {
          setShowDummyProducts(false)
          setProducts(data.data.products)
          setTotalProducts(data.data.total)
          setTotalPages(Math.max(1, data.data.pages))
        }
      } catch (err) {
        if (!active) return

        setShowDummyProducts(true)
        setProducts([])
        setTotalProducts(dummyProductCatalog.length)
        setTotalPages(1)
        setError(null)
      } finally {
        if (active) setLoading(false)
      }
    }, 250)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [search, selectedCategory, minPrice, maxPrice, page])

  const selectedCategoryLabel = useMemo(() => {
    if (selectedCategory === 'all') return 'All categories'
    const found = categories.find((category) => category._id === selectedCategory)
    return found?.name ?? 'Selected category'
  }, [categories, selectedCategory])

  const selectedSortLabel = useMemo(() => {
    return productSortOptions.find((option) => option.value === sortBy)?.label ?? 'Relevance'
  }, [sortBy])

  const displayProducts = useMemo(() => {
    const source = showDummyProducts ? dummyProductCatalog : products
    const normalizedSearch = search.trim().toLowerCase()
    const parsedMinPrice = Number(minPrice)
    const parsedMaxPrice = Number(maxPrice)

    const filtered = source.filter((product) => {
      const productCategoryId = typeof product.category === 'string' ? product.category : product.category._id
      const productCategorySlug = typeof product.category === 'string' ? '' : product.category.slug

      const matchesSearch =
        normalizedSearch.length === 0 ||
        `${product.name} ${product.description}`.toLowerCase().includes(normalizedSearch)

      const matchesCategory =
        selectedCategory === 'all' || productCategoryId === selectedCategory || productCategorySlug === selectedCategory

      const matchesMinPrice =
        minPrice.trim().length === 0 || (!Number.isNaN(parsedMinPrice) && product.price >= parsedMinPrice)

      const matchesMaxPrice =
        maxPrice.trim().length === 0 || (!Number.isNaN(parsedMaxPrice) && product.price <= parsedMaxPrice)

      return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    })

    if (sortBy === 'price-low') {
      return [...filtered].sort((left, right) => left.price - right.price)
    }

    if (sortBy === 'price-high') {
      return [...filtered].sort((left, right) => right.price - left.price)
    }

    if (sortBy === 'newest') {
      return [...filtered].sort(
        (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
      )
    }

    return filtered
  }, [maxPrice, minPrice, products, search, selectedCategory, showDummyProducts, sortBy])

  const inStockCount = displayProducts.filter((product) => product.stock > 0).length
  const averagePrice = displayProducts.length
    ? displayProducts.reduce((sum, product) => sum + product.price, 0) / displayProducts.length
    : 0
  const displayTotalCount = showDummyProducts ? displayProducts.length : totalProducts

  const handleWishlistToggle = (productId: string) => {
    setWishlistIds((current) => {
      if (current.includes(productId)) {
        return current.filter((id) => id !== productId)
      }

      return [productId, ...current]
    })

    setWishlistAnimationIds((current) => (current.includes(productId) ? current : [...current, productId]))

    window.setTimeout(() => {
      setWishlistAnimationIds((current) => current.filter((id) => id !== productId))
    }, 460)
  }

  return (
    <section className="ecom-page space-y-8">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,420px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Catalog Discovery</p>
            <h1 className="mt-2 text-3xl font-black text-white">Products</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Browse and filter your catalog with quick pricing controls and fast add-to-cart actions.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Results</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Boxes className="h-5 w-5 text-[var(--color-primary)]" />
                {displayTotalCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Current Category</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-white">
                <Tag className="h-4 w-4 text-[var(--color-primary)]" />
                {selectedCategoryLabel}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">Filter Products</h2>
            <p className="text-sm text-white/70">Narrow the catalog using keyword, category, and price range.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/15 px-3 py-2 text-xs font-bold text-white transition hover:border-[var(--color-primary)]"
                >
                  Sort: {selectedSortLabel}
                  <ChevronDown className="h-3.5 w-3.5 text-white/70" />
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  sideOffset={8}
                  align="end"
                  className="z-50 min-w-[13rem] rounded-xl border border-white/15 bg-[#243038] p-1 text-white shadow-2xl"
                >
                  {productSortOptions.map((option) => (
                    <DropdownMenu.Item
                      key={option.value}
                      onSelect={() => {
                        setSortBy(option.value)
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm outline-none transition-colors focus:bg-white/10"
                    >
                      <span>{option.label}</span>
                      {sortBy === option.value ? <Check className="h-4 w-4 text-[var(--color-primary)]" /> : null}
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setSelectedCategory('all')
                setMinPrice('')
                setMaxPrice('')
                setSortBy('relevance')
                setPage(1)
              }}
              className="rounded-xl border border-white/20 px-3 py-2 text-xs font-bold text-white transition hover:border-[var(--color-primary)]"
            >
              Reset filters
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <label className="block">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
              <Search className="h-4 w-4 text-[var(--color-primary)]" />
              Keyword
            </span>
            <input
              value={search}
              onChange={(event) => {
                setPage(1)
                setSearch(event.target.value)
              }}
              placeholder="Search products"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-3 py-2 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
          </label>

          <label className="block">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
              <Filter className="h-4 w-4 text-[var(--color-primary)]" />
              Category
            </span>
            <Select
              value={selectedCategory}
              onValueChange={(value) => {
                setPage(1)
                setSelectedCategory(value)
              }}
            >
              <SelectTrigger className="h-[42px]">
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category._id} value={category._id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>

          <label className="block">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
              <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
              Min price
            </span>
            <input
              value={minPrice}
              onChange={(event) => {
                setPage(1)
                setMinPrice(event.target.value)
              }}
              inputMode="numeric"
              placeholder="Min price"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-3 py-2 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
          </label>

          <label className="block">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85">
              <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
              Max price
            </span>
            <input
              value={maxPrice}
              onChange={(event) => {
                setPage(1)
                setMaxPrice(event.target.value)
              }}
              inputMode="numeric"
              placeholder="Max price"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-3 py-2 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
          </label>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-white/60">Visible on page</p>
          <p className="mt-2 text-lg font-bold text-white">{displayProducts.length}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-white/60">In stock</p>
          <p className="mt-2 text-lg font-bold text-white">{inStockCount}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.14em] text-white/60">Average price</p>
          <p className="mt-2 text-lg font-bold text-white">{formatCurrency(averagePrice || 0)}</p>
        </div>
      </div>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      {loading ? (
        <p className="text-sm text-white/70">Loading products...</p>
      ) : displayProducts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/80">
          No products match your filters.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayProducts.map((product) => {
            const wishlisted = wishlistIds.includes(product._id)
            const animatingWishlist = wishlistAnimationIds.includes(product._id)

            return (
              <article key={product._id} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
                {product.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="mb-3 h-44 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="mb-3 h-44 w-full rounded-xl bg-[linear-gradient(135deg,#8A9A5B33,#ffffff10)]" />
                )}

                <div className="flex items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                    <Tag className="h-3.5 w-3.5" />
                    {categoryName(product.category)}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
                      onClick={() => handleWishlistToggle(product._id)}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                        wishlisted
                          ? 'border-rose-300/70 bg-rose-500/15 text-rose-300'
                          : 'border-white/25 bg-black/15 text-white/75 hover:border-rose-300/50 hover:text-rose-200'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 transition-transform duration-300 ${animatingWishlist ? 'wishlist-heart-fluid' : ''}`}
                        fill={wishlisted ? 'currentColor' : 'none'}
                      />
                    </button>

                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${product.stock > 0 ? 'bg-emerald-300/15 text-emerald-100' : 'bg-red-300/15 text-red-100'}`}>
                      {product.stock > 0 ? 'In stock' : 'Out of stock'}
                    </span>
                  </div>
                </div>
                <h2 className="mt-1 text-lg font-extrabold text-white">{product.name}</h2>
                <p className="mt-2 text-sm text-white/75">{truncate(product.description, 110)}</p>

                <div className="mt-4">
                  <div className="mb-3">
                    <p className="text-base font-bold text-white">{formatCurrency(product.price)}</p>
                    <p className="text-xs text-white/70">Stock: {product.stock}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/products/${product._id}`}
                      className="inline-flex items-center justify-center rounded-lg border border-white/25 px-3 py-2 text-xs font-bold text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                    >
                      View item
                    </Link>

                    <button
                      type="button"
                      onClick={() => addItem(normalizeProduct(product), 1)}
                      disabled={product.stock <= 0}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-3 py-2 text-xs font-bold text-[var(--color-surface)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      {product.stock > 0 ? 'Add to cart' : 'Out of stock'}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85">
        <p>
          Page {page} of {totalPages}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1 || loading}
            className="rounded-lg border border-white/25 px-3 py-1.5 transition hover:border-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            disabled={page >= totalPages || loading}
            className="rounded-lg border border-white/25 px-3 py-1.5 transition hover:border-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  )
}
