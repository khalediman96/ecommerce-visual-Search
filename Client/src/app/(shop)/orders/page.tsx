'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { Ban, CircleCheckBig, Clock3, Package2, ShoppingBag, Truck } from 'lucide-react'
import { apiClient } from '@/lib/api'
import { getToken } from '@/lib/auth'
import { ROUTES } from '@/lib/constants'
import { formatCurrency } from '@/lib/utils'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

interface OrderItem {
  product: string
  quantity: number
  price: number
}

interface OrderSummary {
  _id: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  updatedAt: string
}

const statusClasses: Record<OrderStatus, string> = {
  pending: 'bg-amber-300/20 text-amber-100 border-amber-300/40',
  processing: 'bg-sky-300/20 text-sky-100 border-sky-300/40',
  shipped: 'bg-indigo-300/20 text-indigo-100 border-indigo-300/40',
  delivered: 'bg-emerald-300/20 text-emerald-100 border-emerald-300/40',
  cancelled: 'bg-rose-300/20 text-rose-100 border-rose-300/40',
}

export default function OrdersPage() {
  const token = getToken()
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [cancellingId, setCancellingId] = useState<string | null>(null)

  const totalOrders = orders.length
  const pendingOrders = orders.filter((order) => order.status === 'pending').length
  const deliveredOrders = orders.filter((order) => order.status === 'delivered').length
  const totalSpend = orders.reduce((sum, order) => sum + order.total, 0)

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }

    let active = true

    async function fetchOrders() {
      try {
        const { data } = await apiClient.get<ApiResponse<OrderSummary[]>>('/orders', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (active) setOrders(data.data)
      } catch (err) {
        if (!active) return
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message ?? 'Unable to load orders.')
        } else {
          setError('Unable to load orders.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void fetchOrders()

    return () => {
      active = false
    }
  }, [token])

  const cancelOrder = async (orderId: string) => {
    if (!token) return

    setCancellingId(orderId)
    setError(null)

    try {
      const { data } = await apiClient.patch<ApiResponse<OrderSummary>>(
        `/orders/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setOrders((current) => current.map((order) => (order._id === orderId ? data.data : order)))
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? 'Unable to cancel this order.')
      } else {
        setError('Unable to cancel this order.')
      }
    } finally {
      setCancellingId(null)
    }
  }

  if (!token) {
    return (
      <section className="ecom-page space-y-5 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <h1 className="text-3xl font-black text-white">My Orders</h1>
        <p className="text-sm text-white/80">Sign in to view your order history.</p>
        <Link
          href={ROUTES.LOGIN}
          className="mx-auto inline-block rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-[var(--color-surface)]"
        >
          Go to login
        </Link>
      </section>
    )
  }

  return (
    <section className="ecom-page space-y-8">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,420px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Order Tracking</p>
            <h1 className="mt-2 text-3xl font-black text-white">My Orders</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Follow every order from placement to delivery, and cancel pending orders when priorities change.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Total Orders</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Package2 className="h-5 w-5 text-[var(--color-primary)]" />
                {totalOrders}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Total Spend</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <ShoppingBag className="h-5 w-5 text-[var(--color-primary)]" />
                {formatCurrency(totalSpend)}
              </p>
            </div>
          </div>
        </div>
      </header>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      {loading ? (
        <p className="text-sm text-white/70">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/80">
          You have no orders yet.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Pending</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Clock3 className="h-5 w-5 text-[var(--color-primary)]" />
                {pendingOrders}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Delivered</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <CircleCheckBig className="h-5 w-5 text-[var(--color-primary)]" />
                {deliveredOrders}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">In Transit</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Truck className="h-5 w-5 text-[var(--color-primary)]" />
                {orders.filter((order) => order.status === 'processing' || order.status === 'shipped').length}
              </p>
            </div>
          </div>

          {orders.map((order) => {
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)

            return (
              <article key={order._id} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-white/65">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </p>
                    <p className="mt-1 text-sm text-white/80">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-white/85 md:grid-cols-3">
                  <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-3">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/55">Items</p>
                    <p className="mt-2 font-semibold text-white">{itemCount}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-3">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/55">Updated</p>
                    <p className="mt-2 font-semibold text-white">{new Date(order.updatedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/15 px-3 py-3">
                    <p className="text-xs uppercase tracking-[0.12em] text-white/55">Total</p>
                    <p className="mt-2 font-semibold text-white">{formatCurrency(order.total)}</p>
                  </div>
                </div>

                {order.status === 'pending' ? (
                  <button
                    type="button"
                    onClick={() => cancelOrder(order._id)}
                    disabled={cancellingId === order._id}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-300/50 px-3 py-2 text-xs font-bold text-red-100 transition hover:bg-red-300/15 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Ban className="h-3.5 w-3.5" />
                    {cancellingId === order._id ? 'Cancelling...' : 'Cancel order'}
                  </button>
                ) : null}
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
