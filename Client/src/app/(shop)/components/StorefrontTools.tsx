'use client'

import type { FormEvent, MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/lib/constants'
import { discoveryProducts, storeCategories } from '../data'

interface StorefrontToolsProps {
  searchQuery: string
  selectedCategory: string
  selectedPriceRange: string
  selectedSort: string
  activeCategorySlug: string
  resultsCount: number
  hasActiveSearchFilters: boolean
  authRequiredDestination: string
  catalogDestination: string
  onSearchQueryChange: (value: string) => void
  onSelectedCategoryChange: (value: string) => void
  onSelectedPriceRangeChange: (value: string) => void
  onSelectedSortChange: (value: string) => void
  onSearchSubmit: (event: FormEvent<HTMLFormElement>) => void
  onResetFilters: () => void
  onCategorySelect: (slug: string) => void
  onProtectedLinkClick: (event: MouseEvent<HTMLAnchorElement>) => void
  showSideNav?: boolean
  sideNavClassName?: string
}

interface StorefrontCategoryRailProps {
  activeCategorySlug: string
  authRequiredDestination: string
  onCategorySelect: (slug: string) => void
  className?: string
}

export function StorefrontCategoryRail({
  activeCategorySlug,
  authRequiredDestination,
  onCategorySelect,
  className,
}: StorefrontCategoryRailProps) {
  return (
    <aside
      className={cn(
        'self-start rounded-[28px] border border-white/15 bg-[linear-gradient(160deg,#2A363D_0%,#34434C_45%,#2B3941_100%)] p-5',
        className
      )}
    >
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
        <SlidersHorizontal className="h-4 w-4" />
        Smart Categories
      </p>
      <h3 className="mt-2 text-xl font-black text-white">Browse by item type</h3>
      <p className="mt-2 text-sm leading-6 text-white/75">
        Tap a category to preview a focused edit with relevant products and styling cues.
      </p>

      <nav className="mt-4 space-y-2">
        {storeCategories.map((category) => {
          const active = category.slug === activeCategorySlug

          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => onCategorySelect(category.slug)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left text-sm font-semibold transition',
                active
                  ? 'border-[var(--color-primary)] bg-[linear-gradient(135deg,rgba(138,154,91,0.18)_0%,rgba(255,255,255,0.04)_100%)] text-[var(--color-primary)] shadow-[0_0_0_1px_rgba(138,154,91,0.15)]'
                  : 'border-white/15 bg-white/5 text-white hover:border-[var(--color-primary)] hover:bg-white/10 hover:text-[var(--color-primary)]'
              )}
            >
              <span>{category.name}</span>
              <span className="rounded-full border border-white/15 px-2 py-0.5 text-xs text-white/70">
                {category.items}
              </span>
            </button>
          )
        })}
      </nav>

      <div className="mt-5 rounded-xl border border-white/15 bg-black/20 p-4">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
          <Sparkles className="h-4 w-4" />
          Visual Search Assist
        </p>
        <p className="mt-2 text-sm text-white/75">
          Have an item photo? Upload it to find close matches instantly.
        </p>
        <Link
          href={authRequiredDestination}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-[var(--color-primary)]"
        >
          Try visual search
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  )
}

export function StorefrontTools({
  searchQuery,
  selectedCategory,
  selectedPriceRange,
  selectedSort,
  activeCategorySlug,
  resultsCount,
  hasActiveSearchFilters,
  authRequiredDestination,
  catalogDestination,
  onSearchQueryChange,
  onSelectedCategoryChange,
  onSelectedPriceRangeChange,
  onSelectedSortChange,
  onSearchSubmit,
  onResetFilters,
  onCategorySelect,
  onProtectedLinkClick,
  showSideNav = true,
  sideNavClassName,
}: StorefrontToolsProps) {
  const activeCategory = storeCategories.find((category) => category.slug === activeCategorySlug) ?? storeCategories[0]

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">Storefront Tools</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-white md:text-3xl">
            Search, Filter, and Shop by Category
          </h2>
        </div>
        <Link
          href={catalogDestination}
          className="text-sm font-semibold text-[var(--color-primary)] transition-opacity hover:opacity-80"
        >
          Open full shop
        </Link>
      </div>

      <div className={cn('grid gap-6', showSideNav ? 'xl:grid-cols-[300px_minmax(0,1fr)]' : 'xl:grid-cols-1')}>
        {showSideNav ? (
          <StorefrontCategoryRail
            activeCategorySlug={activeCategorySlug}
            authRequiredDestination={authRequiredDestination}
            onCategorySelect={onCategorySelect}
            className={cn('xl:sticky xl:top-28 xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto', sideNavClassName)}
          />
        ) : null}

        <div className="space-y-5">
          <form onSubmit={onSearchSubmit} className="rounded-[28px] border border-white/15 bg-[linear-gradient(145deg,#3D4E571C_0%,#FFFFFF08_100%)] p-4 shadow-lg md:p-5 lg:p-6">
            <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-[1.45fr_repeat(3,minmax(0,1fr))_auto]">
              <label className="relative block md:col-span-2 2xl:col-span-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
                <Input
                  value={searchQuery}
                  onChange={(event) => onSearchQueryChange(event.target.value)}
                  placeholder="Search products, brands, or styles"
                  className="h-[42px] w-full pl-9 pr-3"
                />
              </label>

              <Select value={selectedCategory} onValueChange={onSelectedCategoryChange}>
                <SelectTrigger className="h-[42px]">
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {storeCategories.map((category) => (
                    <SelectItem key={category.slug} value={category.slug}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedPriceRange} onValueChange={onSelectedPriceRangeChange}>
                <SelectTrigger className="h-[42px]">
                  <SelectValue placeholder="Any price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any price</SelectItem>
                  <SelectItem value="under-50">Under $50</SelectItem>
                  <SelectItem value="50-100">$50 - $100</SelectItem>
                  <SelectItem value="100-200">$100 - $200</SelectItem>
                  <SelectItem value="200-plus">$200+</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedSort} onValueChange={onSelectedSortChange}>
                <SelectTrigger className="h-[42px]">
                  <SelectValue placeholder="Sort: Relevance" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Sort: Relevance</SelectItem>
                  <SelectItem value="newest">Sort: Newest</SelectItem>
                  <SelectItem value="price-low">Sort: Price low to high</SelectItem>
                  <SelectItem value="price-high">Sort: Price high to low</SelectItem>
                </SelectContent>
              </Select>

              <button
                type="submit"
                className="rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--color-surface)] transition-transform hover:-translate-y-0.5 md:col-span-2 2xl:col-span-1"
              >
                Search
              </button>
            </div>
          </form>

          <div className="rounded-2xl border border-white/15 bg-black/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">
                Search Results: <span className="text-[var(--color-primary)]">{resultsCount}</span> items
              </p>
              {hasActiveSearchFilters ? (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75 transition-colors hover:text-[var(--color-primary)]"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
            <p className="mt-1 text-xs text-white/65">
              Search is open to everyone. Login is only required when selecting a product card to continue shopping.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[28px] border border-white/15 bg-[linear-gradient(150deg,#2B3941_0%,#36454F_55%,#2C3941_100%)] p-6 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">Category Focus</p>
              <h3 className="mt-2 text-3xl font-black text-white">{activeCategory.name}</h3>
              <p className="mt-2 text-lg font-semibold text-[var(--color-primary)]">{activeCategory.headline}</p>
              <p className="mt-3 text-sm leading-6 text-white/75">{activeCategory.description}</p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">{activeCategory.spotlight}</span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
                  {activeCategory.items} live items
                </span>
              </div>

              <Link
                href={`${ROUTES.CATEGORIES}?focus=${activeCategory.slug}`}
                onClick={onProtectedLinkClick}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-[var(--color-primary)]"
              >
                Browse {activeCategory.name}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative min-h-72 overflow-hidden rounded-[28px] border border-white/15 bg-black/20 shadow-xl">
              <Image
                src={activeCategory.heroImage}
                alt={`${activeCategory.name} category spotlight`}
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#243038CC] via-[#24303833] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">Featured mood</p>
                <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">{activeCategory.spotlight}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {activeCategory.featuredItems.map((item, index) => (
              <Link
                key={item.name}
                href={ROUTES.PRODUCTS}
                onClick={onProtectedLinkClick}
                className={cn(
                  'group overflow-hidden rounded-[24px] border border-white/15 bg-[linear-gradient(180deg,#FFFFFF08_0%,#FFFFFF04_100%)] transition hover:-translate-y-1 hover:border-[var(--color-primary)] hover:bg-white/10',
                  index === 0 ? 'md:col-span-2 xl:col-span-2' : ''
                )}
              >
                <div className={cn('relative overflow-hidden', index === 0 ? 'h-56' : 'h-44')}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes={index === 0 ? '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 35vw' : '(max-width: 767px) 100vw, 25vw'}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#243038C7] via-[#2430382E] to-transparent" />
                </div>
                <div className="space-y-2 p-4">
                  <h4 className={cn('font-extrabold text-white', index === 0 ? 'text-xl' : 'text-base')}>{item.name}</h4>
                  <p className="text-sm leading-6 text-white/70">{item.description}</p>
                  <p className="text-sm font-bold text-[var(--color-primary)]">{item.price}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            {discoveryProducts.map((item) => (
              <Link
                key={item.title}
                href={ROUTES.PRODUCTS}
                onClick={onProtectedLinkClick}
                className="group grid overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(180deg,#FFFFFF08_0%,#FFFFFF04_100%)] transition hover:-translate-y-1 hover:border-[var(--color-primary)] md:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="relative h-52 md:h-full md:min-h-64">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 35vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#243038CC] via-[#24303855] to-transparent" />
                </div>

                <div className="flex flex-col justify-between space-y-2 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">Discovery Set</p>
                  <h3 className="text-lg font-extrabold text-white">{item.title}</h3>
                  <p className="text-sm leading-6 text-white/75">{item.subtitle}</p>
                  <div className="flex items-center justify-between pt-1">
                    <p className="text-sm font-bold text-[var(--color-primary)]">{item.price}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/85">
                      View picks
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}