'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { apiClient } from '@/lib/api'
import { getToken } from '@/lib/auth'
import { ROUTES } from '@/lib/constants'
import { formatCurrency } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

interface CreatedOrder {
  _id: string
}

interface ShippingAddress {
  street: string
  city: string
  state: string
  zip: string
  country: string
}

const initialAddress: ShippingAddress = {
  street: '',
  city: '',
  state: '',
  zip: '',
  country: '',
}

const objectIdPattern = /^[a-f\d]{24}$/i

const legacyDemoProductIdMap: Record<string, string> = {
  'demo-prod-1': '65f1a1000000000000000001',
  'demo-prod-2': '65f1a1000000000000000002',
  'demo-prod-3': '65f1a1000000000000000003',
  'demo-prod-4': '65f1a1000000000000000004',
  'demo-prod-5': '65f1a1000000000000000005',
  'demo-prod-6': '65f1a1000000000000000006',
}

function normalizeCheckoutProductId(productId: string): string | null {
  if (objectIdPattern.test(productId)) return productId
  return legacyDemoProductIdMap[productId] ?? null
}

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)

  const [address, setAddress] = useState<ShippingAddress>(initialAddress)
  const [paymentMethod, setPaymentMethod] = useState<'cash_on_delivery' | 'card'>('cash_on_delivery')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [orderId, setOrderId] = useState<string | null>(null)

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }, [items])

  const hasAuthToken = Boolean(getToken())

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    const token = getToken()
    if (!token) {
      setError('Please sign in before placing an order.')
      return
    }

    if (items.length === 0) {
      setError('Your cart is empty.')
      return
    }

    const normalizedItems = items.map((item) => {
      const normalizedProductId = normalizeCheckoutProductId(item.product._id)
      if (!normalizedProductId) return null

      return {
        product: normalizedProductId,
        quantity: item.quantity,
        price: item.product.price,
      }
    })

    if (normalizedItems.some((item) => item === null)) {
      setError('Some cart items are using unsupported demo IDs. Remove them and add products again before checkout.')
      return
    }

    setSubmitting(true)

    try {
      const payload = {
        items: normalizedItems,
        total: subtotal,
        shippingAddress: address,
        paymentId: paymentMethod === 'card' ? 'demo-card-payment' : undefined,
      }

      const { data } = await apiClient.post<ApiResponse<CreatedOrder>>('/orders', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setOrderId(data.data._id)
      clearCart()
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? 'Unable to place your order. Please try again.')
      } else {
        setError('Unable to place your order. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (orderId) {
    return (
      <section className="ecom-page space-y-5 rounded-2xl border border-white/10 bg-white/5 p-8">
        <h1 className="text-3xl font-black text-white">Order Confirmed</h1>
        <p className="text-sm text-white/80">
          Your order <span className="font-bold text-[var(--color-primary)]">#{orderId.slice(-8).toUpperCase()}</span> has been placed successfully.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={ROUTES.ORDERS}
            className="rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-bold text-[var(--color-surface)]"
          >
            View orders
          </Link>
          <Link
            href={ROUTES.PRODUCTS}
            className="rounded-xl border border-white/25 px-4 py-2.5 text-sm font-bold text-white"
          >
            Continue shopping
          </Link>
        </div>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="ecom-page space-y-6">
        <h1 className="text-3xl font-black text-white">Checkout</h1>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <p className="text-sm text-white/80">Your cart is empty. Add items before checkout.</p>
          <Link
            href={ROUTES.PRODUCTS}
            className="mt-4 inline-block rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--color-surface)]"
          >
            Browse products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="ecom-page space-y-8">
      <header>
        <h1 className="text-3xl font-black text-white">Checkout</h1>
        <p className="mt-2 text-sm text-white/80">Complete shipping details and place your order securely.</p>
      </header>

      {!hasAuthToken ? (
        <div className="rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">
          You need to sign in before placing an order.
        </div>
      ) : null}

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-extrabold text-white">Shipping Address</h2>

          <input
            required
            value={address.street}
            onChange={(event) => setAddress((current) => ({ ...current, street: event.target.value }))}
            placeholder="Street address"
            className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={address.city}
              onChange={(event) => setAddress((current) => ({ ...current, city: event.target.value }))}
              placeholder="City"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
            <input
              required
              value={address.state}
              onChange={(event) => setAddress((current) => ({ ...current, state: event.target.value }))}
              placeholder="State"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={address.zip}
              onChange={(event) => setAddress((current) => ({ ...current, zip: event.target.value }))}
              placeholder="ZIP code"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
            <input
              required
              value={address.country}
              onChange={(event) => setAddress((current) => ({ ...current, country: event.target.value }))}
              placeholder="Country"
              className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-white">Payment Method</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                  paymentMethod === 'cash_on_delivery'
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                    : 'border-white/20 bg-black/10 hover:border-white/35'
                }`}
              >
                <input
                  type="radio"
                  name="payment-method"
                  className="sr-only"
                  checked={paymentMethod === 'cash_on_delivery'}
                  onChange={() => setPaymentMethod('cash_on_delivery')}
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border transition ${
                    paymentMethod === 'cash_on_delivery' ? 'border-[var(--color-primary)]' : 'border-white/40'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      paymentMethod === 'cash_on_delivery' ? 'bg-[var(--color-primary)]' : 'bg-transparent'
                    }`}
                  />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">Cash on delivery</span>
                  <span className="block text-xs text-white/65">Pay once your order arrives.</span>
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                  paymentMethod === 'card'
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10'
                    : 'border-white/20 bg-black/10 hover:border-white/35'
                }`}
              >
                <input
                  type="radio"
                  name="payment-method"
                  className="sr-only"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border transition ${
                    paymentMethod === 'card' ? 'border-[var(--color-primary)]' : 'border-white/40'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      paymentMethod === 'card' ? 'bg-[var(--color-primary)]' : 'bg-transparent'
                    }`}
                  />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">Card (demo)</span>
                  <span className="block text-xs text-white/65">Use demo card flow for testing.</span>
                </span>
              </label>
            </div>
          </fieldset>

          <button
            type="submit"
            disabled={submitting || !hasAuthToken}
            className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Placing order...' : 'Place order'}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-extrabold text-white">Order Summary</h2>
          <div className="mt-4 space-y-3 text-sm text-white/85">
            {items.map((item) => (
              <div key={item.product._id} className="flex items-center justify-between gap-3">
                <p>
                  {item.quantity}x {item.product.name}
                </p>
                <p>{formatCurrency(item.product.price * item.quantity)}</p>
              </div>
            ))}
            <div className="border-t border-white/15 pt-3" />
            <p className="flex items-center justify-between text-base font-bold text-white">
              <span>Total</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
