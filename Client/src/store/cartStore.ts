import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@/types/cart'
import type { Product } from '@/types/product'

interface CartState {
  hydrated: boolean
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  total: () => number
  itemCount: () => number
  setHydrated: (value: boolean) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      items: [],
      setHydrated: (value) => set({ hydrated: value }),
      addItem: (product, quantity = 1) => {
        if (quantity <= 0) return

        set((state) => {
          const existing = state.items.find((i) => i.product._id === product._id)
          if (existing) {
            const nextQuantity = Math.max(1, existing.quantity + quantity)
            return {
              items: state.items.map((i) =>
                i.product._id === product._id ? { ...i, quantity: nextQuantity } : i
              ),
            }
          }

          return { items: [...state.items, { product, quantity }] }
        })
      },
      removeItem: (productId) => set((state) => ({ items: state.items.filter((i) => i.product._id !== productId) })),
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          set((state) => ({ items: state.items.filter((i) => i.product._id !== productId) }))
          return
        }

        set((state) => ({
          items: state.items.map((i) =>
            i.product._id === productId ? { ...i, quantity } : i
          ),
        }))
      },
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: 'cart-store',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)
