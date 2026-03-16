import type { CartItem } from './cart'

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface Order {
  _id: string
  user: string
  items: CartItem[]
  total: number
  status: OrderStatus
  shippingAddress: Address
  paymentId?: string
  createdAt: string
  updatedAt: string
}

export interface Address {
  street: string
  city: string
  state: string
  zip: string
  country: string
}
