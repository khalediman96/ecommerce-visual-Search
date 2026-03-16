'use client'

import type { MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { FeaturedProduct } from '../data'

interface FeaturedProductsProps {
  products: FeaturedProduct[]
  catalogDestination: string
  onProtectedLinkClick: (event: MouseEvent<HTMLAnchorElement>) => void
}

export function FeaturedProducts({ products, catalogDestination, onProtectedLinkClick }: FeaturedProductsProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">Curated Drops</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-white md:text-3xl">Featured Products</h2>
        </div>
        <Link
          href={catalogDestination}
          className="text-sm font-semibold text-[var(--color-primary)] transition-opacity hover:opacity-80"
        >
          Explore full catalog
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-12">
        {products.map((product, index) => {
          const isLeadCard = index === 0

          return (
          <Link
            key={product.name}
            href={ROUTES.PRODUCTS}
            onClick={onProtectedLinkClick}
            className={cn(
              'group relative overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(180deg,#41535C22_0%,#FFFFFF08_100%)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:bg-white/10',
              isLeadCard ? 'md:col-span-2 xl:col-span-6' : 'xl:col-span-3'
            )}
          >
            <div className={cn('relative overflow-hidden', isLeadCard ? 'h-72 md:h-[23rem]' : 'h-56')}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes={isLeadCard ? '(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 45vw' : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw'}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(36,48,56,0.12)_0%,rgba(36,48,56,0.3)_52%,rgba(36,48,56,0.92)_100%)]" />
              <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-[#243038CC] px-2.5 py-1 text-xs font-semibold text-white">
                {product.badge}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">{product.category}</p>
                    <h3 className={cn('mt-2 font-extrabold tracking-tight text-white', isLeadCard ? 'text-2xl md:text-3xl' : 'text-xl')}>
                      {product.name}
                    </h3>
                  </div>
                  <p className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-sm font-bold text-[var(--color-primary)]">
                    {product.price}
                  </p>
                </div>
              </div>
            </div>

            <div className={cn('space-y-3 p-5', isLeadCard && 'md:flex md:items-end md:justify-between md:gap-6')}>
              <p className={cn('text-sm leading-6 text-white/72', isLeadCard && 'md:max-w-xl')}>
                {product.description}
              </p>
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
                Tap to view item
              </span>
            </div>
          </Link>
          )
        })}

        {products.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-white/20 bg-white/5 p-8 text-center">
            <p className="text-lg font-bold text-white">No products match your current filters</p>
            <p className="mt-2 text-sm text-white/70">Adjust your query or clear filters to explore more items.</p>
          </div>
        ) : null}
      </div>
    </section>
  )
}