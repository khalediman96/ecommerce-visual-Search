'use client'

import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import axios from 'axios'
import { ArrowLeft, CheckCircle2, ShoppingCart, Star, Tag, Truck, ZoomIn } from 'lucide-react'
import { apiClient } from '@/lib/api'
import { ROUTES } from '@/lib/constants'
import { formatCurrency } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types/product'
import {
  dummyProductCatalog,
  dummyProductMetaById,
  type ProductDetailMeta,
  type ProductWithCategory,
} from '../dummyData'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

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

function buildFallbackMeta(product: ProductWithCategory): ProductDetailMeta {
  const categorySlug = typeof product.category === 'string' ? '' : product.category.slug
  const sizeScale =
    categorySlug === 'sneakers'
      ? ['40', '41', '42', '43', '44']
      : categorySlug === 'apparel'
        ? ['S', 'M', 'L', 'XL']
        : ['One Size']

  return {
    sizes: sizeScale,
    material: 'Premium-grade build designed for daily use.',
    fit: categorySlug === 'apparel' ? 'Relaxed modern fit.' : 'Balanced ergonomic profile.',
    shipping: 'Free standard shipping with order tracking.',
    care: 'Follow care instructions on package label.',
    highlights: ['Quality-tested', 'Reliable performance', 'Customer-favorite design'],
  }
}

export default function ProductDetailsPage() {
  const params = useParams()
  const productIdParam = params.productId
  const productId = Array.isArray(productIdParam) ? productIdParam[0] : productIdParam

  const addItem = useCartStore((state) => state.addItem)

  const [product, setProduct] = useState<ProductWithCategory | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [isZooming, setIsZooming] = useState(false)
  const [zoomPoint, setZoomPoint] = useState({ x: 50, y: 50 })

  useEffect(() => {
    let active = true

    async function fetchProduct() {
      if (!productId) {
        if (active) {
          setError('Product not found.')
          setLoading(false)
        }
        return
      }

      const localDummyProduct = dummyProductCatalog.find((item) => item._id === productId)
      if (localDummyProduct) {
        if (active) {
          setProduct(localDummyProduct)
          setError(null)
          setLoading(false)
        }
        return
      }

      try {
        const { data } = await apiClient.get<ApiResponse<ProductWithCategory>>(`/products/${productId}`)
        if (!active) return

        setProduct(data.data)
        setError(null)
      } catch (err) {
        if (!active) return

        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message ?? 'Unable to load product details.')
        } else {
          setError('Unable to load product details.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void fetchProduct()

    return () => {
      active = false
    }
  }, [productId])

  const detailMeta = useMemo(() => {
    if (!product) return null
    return dummyProductMetaById[product._id] ?? buildFallbackMeta(product)
  }, [product])

  const galleryImages = useMemo(() => {
    if (!product) return []
    return product.images.length > 0
      ? product.images
      : ['https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80']
  }, [product])

  useEffect(() => {
    setSelectedImage(galleryImages[0] ?? '')
  }, [galleryImages])

  useEffect(() => {
    if (!detailMeta) return
    setSelectedSize(detailMeta.sizes[0] ?? '')
  }, [detailMeta])

  const averageRating = product?.rating ?? 0
  const roundedRating = Math.round(averageRating)

  const handleImageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const relativeX = ((event.clientX - bounds.left) / bounds.width) * 100
    const relativeY = ((event.clientY - bounds.top) / bounds.height) * 100

    setZoomPoint({
      x: Math.max(0, Math.min(100, relativeX)),
      y: Math.max(0, Math.min(100, relativeY)),
    })
  }

  if (loading) {
    return <p className="text-sm text-white/70">Loading product details...</p>
  }

  if (!product || !detailMeta) {
    return (
      <section className="ecom-page space-y-6 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-black text-white">Item unavailable</h1>
        <p className="text-sm text-white/80">{error ?? 'We could not load this product right now.'}</p>
        <Link
          href={ROUTES.PRODUCTS}
          className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--color-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>
      </section>
    )
  }

  return (
    <section className="ecom-page space-y-8">
      <div className="flex flex-wrap items-center gap-2 text-sm text-white/75">
        <Link href={ROUTES.PRODUCTS} className="transition hover:text-[var(--color-primary)]">
          Products
        </Link>
        <span>/</span>
        <span className="text-white/95">{product.name}</span>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <div
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
            onMouseMove={handleImageMouseMove}
            className="group relative overflow-hidden rounded-3xl border border-white/15 bg-black/20"
          >
            {selectedImage ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="h-[30rem] w-full object-cover transition-transform duration-200 ease-out md:h-[36rem]"
                  style={{
                    transform: isZooming ? 'scale(2)' : 'scale(1)',
                    transformOrigin: `${zoomPoint.x}% ${zoomPoint.y}%`,
                  }}
                />
                <div className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#243038CC] px-2.5 py-1 text-xs font-semibold text-white">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Hover to zoom
                </div>
              </>
            ) : (
              <div className="h-[30rem] w-full bg-[linear-gradient(120deg,#8A9A5B35,#ffffff10)] md:h-[36rem]" />
            )}
          </div>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
            {galleryImages.map((imageUrl, index) => (
              <button
                key={`${imageUrl}-${index}`}
                type="button"
                onClick={() => setSelectedImage(imageUrl)}
                className={`overflow-hidden rounded-xl border transition ${
                  imageUrl === selectedImage ? 'border-[var(--color-primary)]' : 'border-white/15 hover:border-white/40'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={`${product.name} angle ${index + 1}`}
                  className="h-20 w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <aside className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
            <Tag className="h-3.5 w-3.5" />
            {categoryName(product.category)}
          </p>

          <div>
            <h1 className="text-3xl font-black text-white">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-1 text-amber-300">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-4 w-4 ${index < roundedRating ? 'fill-amber-300 text-amber-300' : 'text-white/25'}`}
                  />
                ))}
              </div>
              <span className="font-semibold text-white">{averageRating.toFixed(1)}</span>
              <span className="text-white/65">({product.reviewCount} reviews)</span>
            </div>
          </div>

          <p className="text-sm leading-6 text-white/80">{product.description}</p>

          <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-white/60">Price</p>
            <p className="mt-1 text-3xl font-black text-white">{formatCurrency(product.price)}</p>
            <p className={`mt-2 text-sm font-semibold ${product.stock > 0 ? 'text-emerald-200' : 'text-red-200'}`}>
              {product.stock > 0 ? `${product.stock} items in stock` : 'Currently out of stock'}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-white">Select size</p>
            <div className="flex flex-wrap gap-2">
              {detailMeta.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
                    selectedSize === size
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-[var(--color-primary)]'
                      : 'border-white/20 text-white hover:border-white/45'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2 rounded-2xl border border-white/10 bg-black/10 p-4 text-sm text-white/80">
            <p>
              <span className="font-semibold text-white">Material:</span> {detailMeta.material}
            </p>
            <p>
              <span className="font-semibold text-white">Fit:</span> {detailMeta.fit}
            </p>
            <p className="flex items-start gap-2">
              <Truck className="mt-0.5 h-4 w-4 text-[var(--color-primary)]" />
              <span>
                <span className="font-semibold text-white">Shipping:</span> {detailMeta.shipping}
              </span>
            </p>
            <p>
              <span className="font-semibold text-white">Care:</span> {detailMeta.care}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => addItem(normalizeProduct(product), 1)}
              disabled={product.stock <= 0}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to cart
            </button>

            <Link
              href={ROUTES.CART}
              className="inline-flex items-center justify-center rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              Go to cart
            </Link>
          </div>
        </aside>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-extrabold text-white">Item Highlights</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {detailMeta.highlights.map((highlight) => (
            <p
              key={highlight}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-black/10 px-3 py-2 text-sm text-white/85"
            >
              <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)]" />
              {highlight}
            </p>
          ))}
        </div>
      </section>
    </section>
  )
}
