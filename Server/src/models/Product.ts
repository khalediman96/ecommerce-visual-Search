import { Schema, model, Document, Types } from 'mongoose'

export interface IProduct extends Document {
  name: string
  description: string
  price: number
  images: string[]
  category: Types.ObjectId
  stock: number
  rating: number
  reviewCount: number
  tags: string[]
  embedding?: number[]
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    images: [{ type: String }],
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    stock: { type: Number, required: true, default: 0, min: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    tags: [{ type: String }],
    embedding: [{ type: Number }],
  },
  { timestamps: true }
)

productSchema.index({ name: 'text', description: 'text', tags: 'text' })

export const Product = model<IProduct>('Product', productSchema)
