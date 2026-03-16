import { Schema, model, Types } from 'mongoose'

export interface IImageEmbedding {
  product: Types.ObjectId
  imageUrl: string
  embedding: number[]
  model: string
}

const imageEmbeddingSchema = new Schema<IImageEmbedding>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    imageUrl: { type: String, required: true },
    embedding: { type: [Number], required: true },
    model: { type: String, required: true, default: 'clip' },
  },
  { timestamps: true }
)

imageEmbeddingSchema.index({ product: 1 })

export const ImageEmbedding = model<IImageEmbedding>('ImageEmbedding', imageEmbeddingSchema)
