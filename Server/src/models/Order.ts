import { Schema, model, Document, Types } from 'mongoose'

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

interface OrderItem {
  product: Types.ObjectId
  quantity: number
  price: number
}

interface Address {
  street: string
  city: string
  state: string
  zip: string
  country: string
}

export interface IOrder extends Document {
  user: Types.ObjectId
  items: OrderItem[]
  total: number
  status: OrderStatus
  shippingAddress: Address
  paymentId?: string
}

const orderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
      },
    ],
    total: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
    shippingAddress: {
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String,
    },
    paymentId: String,
  },
  { timestamps: true }
)

export const Order = model<IOrder>('Order', orderSchema)
