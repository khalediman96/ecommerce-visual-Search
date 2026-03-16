import { Schema, model, Document } from 'mongoose'

export interface ICategory extends Document {
  name: string
  slug: string
  description?: string
  image?: string
  parent?: ICategory['_id']
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    image: String,
    parent: { type: Schema.Types.ObjectId, ref: 'Category' },
  },
  { timestamps: true }
)

export const Category = model<ICategory>('Category', categorySchema)
