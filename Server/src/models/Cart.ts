import { Schema, model, Document, Types } from 'mongoose'

interface CartItem {
  product: Types.ObjectId
  quantity: number
  price: number
}

export interface ICart extends Document {
  user: Types.ObjectId
  items: CartItem[]
  total: number
}

const cartSchema = new Schema<ICart>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true },
      },
    ],
    total: { type: Number, default: 0 },
  },
  { timestamps: true }
)

export const Cart = model<ICart>('Cart', cartSchema)
