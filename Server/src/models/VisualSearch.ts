import { Schema, model, Document, Types } from 'mongoose'

interface SearchResult {
  product: Types.ObjectId
  score: number
}

export interface IVisualSearch extends Document {
  user?: Types.ObjectId
  imageUrl: string
  results: SearchResult[]
}

const visualSearchSchema = new Schema<IVisualSearch>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    imageUrl: { type: String, required: true },
    results: [
      {
        product: { type: Schema.Types.ObjectId, ref: 'Product' },
        score: { type: Number },
      },
    ],
  },
  { timestamps: true }
)

export const VisualSearch = model<IVisualSearch>('VisualSearch', visualSearchSchema)
