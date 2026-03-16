"use client"

import { useEffect, useState, type FormEvent, type MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import useEmblaCarousel from 'embla-carousel-react'
import { Boxes, Clock3, Zap } from 'lucide-react'
import { FeaturedProducts } from './components/FeaturedProducts'
import { StorefrontCategoryRail, StorefrontTools } from './components/StorefrontTools'
import { defaultCategorySlug, featuredProducts } from './data'
import { isAuthenticated } from '@/lib/auth'
import { ROUTES, APP_NAME } from '@/lib/constants'

const defaultSearchFilters = {
  query: '',
  category: 'all',
  priceRange: 'all',
  sort: 'relevance',
}

const heroStats = [
  {
    label: 'Live Inventory',
    value: '28,000+ items',
    detail: 'Multi-category catalog refreshed daily.',
    Icon: Boxes,
  },
  {
    label: 'AI Match Speed',
    value: 'Under 2 seconds',
    detail: 'Instant visual similarity ranking.',
    Icon: Zap,
  },
  {
    label: 'Daily Curations',
    value: 'Updated at 8 AM',
    detail: 'Fresh picks tailored to trends.',
    Icon: Clock3,
  },
]

const heroSlides = [
  {
    src: '/images/hero-img-1.png',
    alt: 'Model showcasing urban fashion collection in storefront hero',
  },
  {
    src: '/images/hero-img-2.png',
    alt: 'Lifestyle product hero image with curated commerce experience',
  },
  {
    src: '/images/hero-img-3.png',
    alt: 'Modern ecommerce hero photo with premium products',
  },
   {
    src: '/images/hero-img-4.png',
    alt: 'Modern ecommerce hero photo with premium products',
  },
   {
    src: '/images/hero-img-5.png',
    alt: 'Modern ecommerce hero photo with premium products',
  },
   {
    src: '/images/hero-img-6.png',
    alt: 'Modern ecommerce hero photo with premium products',
  },
   {
    src: '/images/hero-img-7.png',
    alt: 'Modern ecommerce hero photo with premium products',
  },
]

function getNumericPrice(value: string): number {
  return Number(value.replace(/[^0-9.]/g, '')) || 0
}

export default function HomePage() {
  const router = useRouter()
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const [mounted, setMounted] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [selectedSort, setSelectedSort] = useState('relevance')
  const [activeCategorySlug, setActiveCategorySlug] = useState(defaultCategorySlug)
  const [activeSearchFilters, setActiveSearchFilters] = useState(defaultSearchFilters)
  const [selectedHeroSlide, setSelectedHeroSlide] = useState(0)

  useEffect(() => {
    const syncAuthState = () => {
      setAuthenticated(isAuthenticated())
    }

    setMounted(true)
    syncAuthState()

    window.addEventListener('storage', syncAuthState)
    window.addEventListener('auth-change', syncAuthState)

    return () => {
      window.removeEventListener('storage', syncAuthState)
      window.removeEventListener('auth-change', syncAuthState)
    }
  }, [])

  useEffect(() => {
    const routesToPrefetch = [
      ROUTES.PRODUCTS,
      ROUTES.CATEGORIES,
      ROUTES.VISUAL_SEARCH,
      ROUTES.CART,
      ROUTES.LOGIN,
      ROUTES.REGISTER,
      ROUTES.SETTINGS,
      ROUTES.PROFILE,
    ]

    const timer = window.setTimeout(() => {
      routesToPrefetch.forEach((route) => {
        void router.prefetch(route)
      })
    }, 200)

    return () => {
      window.clearTimeout(timer)
    }
  }, [router])

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setSelectedHeroSlide(emblaApi.selectedScrollSnap())
    }

    onSelect()
    emblaApi.on('select', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const timer = window.setInterval(() => {
      emblaApi.scrollNext()
    }, 3000)

    return () => {
      window.clearInterval(timer)
    }
  }, [emblaApi])

  const authRequiredDestination = mounted && authenticated ? ROUTES.VISUAL_SEARCH : ROUTES.LOGIN
  const catalogDestination = mounted && authenticated ? ROUTES.PRODUCTS : ROUTES.LOGIN

  const handleProtectedLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isAuthenticated()) {
      event.preventDefault()
      router.push(ROUTES.LOGIN)
    }
  }

  const handleSelectedCategoryChange = (value: string) => {
    setSelectedCategory(value)
    if (value !== 'all') {
      setActiveCategorySlug(value)
    }
  }

  const handleCategorySelect = (slug: string) => {
    setActiveCategorySlug(slug)
    setSelectedCategory(slug)
    setActiveSearchFilters((current) => ({
      ...current,
      category: slug,
    }))
  }

  const handleStoreSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (selectedCategory !== 'all') {
      setActiveCategorySlug(selectedCategory)
    }

    setActiveSearchFilters({
      query: searchQuery,
      category: selectedCategory,
      priceRange: selectedPriceRange,
      sort: selectedSort,
    })
  }

  const handleResetSearchFilters = () => {
    setSearchQuery(defaultSearchFilters.query)
    setSelectedCategory(defaultSearchFilters.category)
    setSelectedPriceRange(defaultSearchFilters.priceRange)
    setSelectedSort(defaultSearchFilters.sort)
    setActiveCategorySlug(defaultCategorySlug)
    setActiveSearchFilters(defaultSearchFilters)
  }

  const hasActiveSearchFilters =
    activeSearchFilters.query.trim().length > 0 ||
    activeSearchFilters.category !== 'all' ||
    activeSearchFilters.priceRange !== 'all' ||
    activeSearchFilters.sort !== 'relevance'

  const featuredSearchResults = (() => {
    const normalizedQuery = activeSearchFilters.query.trim().toLowerCase()

    const filtered = featuredProducts.filter((product) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${product.name} ${product.category} ${product.badge} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery)

      const matchesCategory =
        activeSearchFilters.category === 'all' || product.categorySlug === activeSearchFilters.category

      const numericPrice = getNumericPrice(product.price)
      const matchesPriceRange =
        activeSearchFilters.priceRange === 'all' ||
        (activeSearchFilters.priceRange === 'under-50' && numericPrice < 50) ||
        (activeSearchFilters.priceRange === '50-100' && numericPrice >= 50 && numericPrice <= 100) ||
        (activeSearchFilters.priceRange === '100-200' && numericPrice > 100 && numericPrice <= 200) ||
        (activeSearchFilters.priceRange === '200-plus' && numericPrice > 200)

      return matchesQuery && matchesCategory && matchesPriceRange
    })

    if (activeSearchFilters.sort === 'price-low') {
      return [...filtered].sort((left, right) => getNumericPrice(left.price) - getNumericPrice(right.price))
    }

    if (activeSearchFilters.sort === 'price-high') {
      return [...filtered].sort((left, right) => getNumericPrice(right.price) - getNumericPrice(left.price))
    }

    if (activeSearchFilters.sort === 'newest') {
      return [...filtered].reverse()
    }

    return filtered
  })()

  return (
    <section data-page="home" className="ecom-page xl:grid xl:grid-cols-[300px_minmax(0,1fr)] xl:items-start xl:gap-6">
      <aside className="hidden xl:block">
        <div className="relative h-full w-[300px]">
          <StorefrontCategoryRail
            activeCategorySlug={activeCategorySlug}
            authRequiredDestination={authRequiredDestination}
            onCategorySelect={handleCategorySelect}
            className="fixed top-28 h-[calc(100vh-8rem)] w-[300px] overflow-y-auto"
          />
        </div>
      </aside>

      <div className="min-w-0 space-y-14 xl:pr-2">
        <div className="grid gap-8 rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_20%_20%,#8A9A5B66_0%,transparent_36%),linear-gradient(125deg,#243038_0%,#36454F_55%,#2C3941_100%)] p-8 shadow-2xl md:grid-cols-[1.1fr_0.9fr] md:items-center md:p-12">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/80">
              AI Product Discovery
            </p>
            <h1 className="max-w-3xl text-3xl font-black leading-tight text-white md:text-5xl">
              Find exactly what you want, even when you only have a photo.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 md:text-lg">
              VisualShop combines computer vision and commerce workflows so your next product search feels instant, intuitive, and precise.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={authRequiredDestination}
                className="rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-bold text-[var(--color-surface)] transition-transform hover:-translate-y-0.5"
              >
                Start Visual Search
              </Link>

              {mounted ? (
                authenticated ? (
                  <Link
                    href={ROUTES.PRODUCTS}
                    className="rounded-full border border-white/35 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    Browse Catalog
                  </Link>
                ) : (
                  <Link
                    href={ROUTES.REGISTER}
                    className="rounded-full border border-white/35 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                  >
                    Create Free Account
                  </Link>
                )
              ) : null}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {heroStats.map(({ label, value, detail, Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/20 bg-[linear-gradient(140deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.04)_100%)] px-3 py-3 shadow-lg shadow-black/20"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/65">{label}</p>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/25 text-[var(--color-primary)]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 text-base font-black text-white">{value}</p>
                  <p className="mt-1 text-xs text-white/65">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/20">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {heroSlides.map((slide, index) => (
                  <div key={slide.src} className="min-w-0 flex-[0_0_100%]">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={960}
                      height={760}
                      priority={index === 0}
                      className="h-[22rem] w-full object-cover md:h-[27rem]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-image-gradient-overlay" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#243038B8] via-[#24303833] to-transparent" />

            <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-[#243038B8] px-2 py-1">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Go to hero slide ${index + 1}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    selectedHeroSlide === index ? 'bg-[var(--color-primary)]' : 'bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <StorefrontTools
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedPriceRange={selectedPriceRange}
          selectedSort={selectedSort}
          activeCategorySlug={activeCategorySlug}
          resultsCount={featuredSearchResults.length}
          hasActiveSearchFilters={hasActiveSearchFilters}
          authRequiredDestination={authRequiredDestination}
          catalogDestination={catalogDestination}
          onSearchQueryChange={setSearchQuery}
          onSelectedCategoryChange={handleSelectedCategoryChange}
          onSelectedPriceRangeChange={setSelectedPriceRange}
          onSelectedSortChange={setSelectedSort}
          onSearchSubmit={handleStoreSearch}
          onResetFilters={handleResetSearchFilters}
          onCategorySelect={handleCategorySelect}
          onProtectedLinkClick={handleProtectedLinkClick}
          showSideNav={false}
        />

        <FeaturedProducts
          products={featuredSearchResults}
          catalogDestination={catalogDestination}
          onProtectedLinkClick={handleProtectedLinkClick}
        />

        <footer className="hidden xl:flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[var(--color-surface)] px-6 py-5 text-sm text-white/75">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href={ROUTES.PRODUCTS} className="transition-colors hover:text-[var(--color-primary)]">Shop</Link>
            <Link href={ROUTES.VISUAL_SEARCH} className="transition-colors hover:text-[var(--color-primary)]">Visual Search</Link>
            <Link href={ROUTES.SETTINGS} className="transition-colors hover:text-[var(--color-primary)]">Settings</Link>
          </div>
        </footer>
      </div>
    </section>
  )
}
