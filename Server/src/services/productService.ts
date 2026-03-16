import { Product } from '../models/Product'
import { productEmbeddingService } from './productEmbeddingService'

function runInBackground(task: Promise<void>) {
  task.catch((error) => {
    console.error('Background task failed:', error)
  })
}

export const productService = {
  async getAll(query: Record<string, unknown>) {
    const page = Number(query.page ?? 1)
    const limit = Number(query.limit ?? 20)
    const skip = (page - 1) * limit

    const filter: Record<string, unknown> = {}
    if (query.category) filter.category = query.category
    if (query.search) filter.$text = { $search: query.search }
    if (query.minPrice || query.maxPrice) {
      filter.price = {}
      if (query.minPrice) (filter.price as Record<string, unknown>).$gte = Number(query.minPrice)
      if (query.maxPrice) (filter.price as Record<string, unknown>).$lte = Number(query.maxPrice)
    }

    const [products, total] = await Promise.all([
      Product.find(filter).skip(skip).limit(limit).populate('category', 'name slug'),
      Product.countDocuments(filter),
    ])

    return { products, total, page, pages: Math.ceil(total / limit) }
  },

  async getById(id: string) {
    const product = await Product.findById(id).populate('category')
    if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 })
    return product
  },

  async create(data: Record<string, unknown>) {
    const product = await Product.create(data)
    runInBackground(productEmbeddingService.syncProductEmbeddingsById(String(product._id)))
    return product
  },

  async update(id: string, data: Record<string, unknown>) {
    const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true })
    if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 })

    runInBackground(productEmbeddingService.syncProductEmbeddingsById(String(product._id)))
    return product
  },

  async delete(id: string) {
    const product = await Product.findByIdAndDelete(id)
    if (!product) throw Object.assign(new Error('Product not found'), { statusCode: 404 })

    await productEmbeddingService.deleteProductEmbeddingsById(id)
  },
}
