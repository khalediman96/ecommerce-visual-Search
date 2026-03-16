'use client'

import Link from 'next/link'
import { Package2, ShoppingBag, ShoppingCart, Trash2, Truck } from 'lucide-react'
import { ROUTES } from '@/lib/constants'
import { formatCurrency, truncate } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'

export default function CartPage() {
  const hydrated = useCartStore((state) => state.hydrated)
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const clearCart = useCartStore((state) => state.clearCart)

  if (!hydrated) {
    return <p className="text-sm text-white/70">Loading cart...</p>
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  if (items.length === 0) {
    return (
      <section className="ecom-page space-y-6">
        <div className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B35_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-8 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--color-primary)]">
            <ShoppingCart className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-3xl font-black text-white">Your Cart</h1>
          <p className="mt-2 text-white/80">Your cart is currently empty.</p>
          <Link
            href={ROUTES.PRODUCTS}
            className="mt-4 inline-block rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90"
          >
            Browse products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="ecom-page space-y-8">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B35_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,420px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Cart Review</p>
            <h1 className="mt-2 text-3xl font-black text-white">Your Cart</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Review selected items, adjust quantities, and move toward checkout with a clear order summary.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Items</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Package2 className="h-5 w-5 text-[var(--color-primary)]" />
                {itemCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Subtotal</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <ShoppingBag className="h-5 w-5 text-[var(--color-primary)]" />
                {formatCurrency(subtotal)}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Shipping</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Truck className="h-5 w-5 text-[var(--color-primary)]" />
                Free
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
        <p className="text-sm text-white/80">
          {itemCount} item{itemCount === 1 ? '' : 's'} selected and ready for checkout.
        </p>
        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-sm font-semibold text-white transition hover:border-red-300 hover:text-red-200"
        >
          <Trash2 className="h-4 w-4" />
          Clear cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.product._id} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10">
              <div className="flex gap-4">
                {item.product.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                ) : (
                  <div className="h-24 w-24 rounded-xl bg-[linear-gradient(135deg,#8A9A5B33,#ffffff14)]" />
                )}

                <div className="flex-1">
                  <h2 className="text-lg font-bold text-white">{item.product.name}</h2>
                  <p className="mt-1 text-sm text-white/75">{truncate(item.product.description, 100)}</p>
                  <p className="mt-2 text-sm font-semibold text-[var(--color-primary)]">
                    {formatCurrency(item.product.price)} each
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const nextQuantity = item.quantity - 1
                        if (nextQuantity <= 0) {
                          removeItem(item.product._id)
                          return
                        }
                        updateQuantity(item.product._id, nextQuantity)
                      }}
                      className="rounded border border-white/30 px-2.5 py-1 text-sm text-white"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold text-white">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                      className="rounded border border-white/30 px-2.5 py-1 text-sm text-white"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={() => removeItem(item.product._id)}
                      className="ml-1 inline-flex items-center gap-1 text-xs font-semibold text-red-200 transition hover:text-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>

                <p className="text-sm font-bold text-white">
                  {formatCurrency(item.product.price * item.quantity)}
                </p>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-extrabold text-white">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm text-white/85">
            <p className="flex items-center justify-between">
              <span>Items</span>
              <span>{itemCount}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </p>
            <div className="my-2 border-t border-white/15" />
            <p className="flex items-center justify-between text-base font-bold text-white">
              <span>Total</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
          </div>

          <Link
            href={ROUTES.CHECKOUT}
            className="mt-5 block rounded-xl bg-[var(--color-primary)] px-4 py-3 text-center text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90"
          >
            Proceed to checkout
          </Link>

          <Link
            href={ROUTES.PRODUCTS}
            className="mt-2 block rounded-xl border border-white/25 px-4 py-3 text-center text-sm font-bold text-white transition hover:border-[var(--color-primary)]"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  )
}
