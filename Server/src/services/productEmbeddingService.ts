import { ImageEmbedding } from '../models/ImageEmbedding'
import { Product } from '../models/Product'
import { imageProcessor } from '../utils/imageProcessor'

const MAX_IMAGES_TO_INDEX = Number(process.env.VISUAL_SEARCH_MAX_IMAGES_PER_PRODUCT ?? 3)

let catalogSyncPromise: Promise<void> | null = null

function sanitizeImageUrls(images: unknown): string[] {
  if (!Array.isArray(images)) return []

  return images
    .filter((value): value is string => typeof value === 'string' && value.trim().length > 0)
    .slice(0, Math.max(1, MAX_IMAGES_TO_INDEX))
}

async function syncProductEmbeddingsById(productId: string): Promise<void> {
  const product = await Product.findById(productId).select('_id images')
  if (!product) return

  const imageUrls = sanitizeImageUrls(product.images)
  await ImageEmbedding.deleteMany({ product: product._id })

  if (imageUrls.length === 0) {
    await Product.findByIdAndUpdate(product._id, { embedding: [] })
    return
  }

  const preparedEmbeddings: Array<{
    product: typeof product._id
    imageUrl: string
    embedding: number[]
    model: string
  }> = []

  for (const imageUrl of imageUrls) {
    try {
      const embedding = await imageProcessor.generateEmbedding(imageUrl)
      preparedEmbeddings.push({
        product: product._id,
        imageUrl,
        embedding,
        model: imageProcessor.modelName,
      })
    } catch (error) {
      console.error(`Failed to generate product embedding for ${String(product._id)} and image ${imageUrl}`, error)
    }
  }

  if (preparedEmbeddings.length === 0) {
    await Product.findByIdAndUpdate(product._id, { embedding: [] })
    return
  }

  await ImageEmbedding.insertMany(preparedEmbeddings, { ordered: false })

  // Keep one normalized vector on product for diagnostics and possible fallback usage.
  await Product.findByIdAndUpdate(product._id, {
    embedding: preparedEmbeddings[0].embedding,
  })
}

async function deleteProductEmbeddingsById(productId: string): Promise<void> {
  await ImageEmbedding.deleteMany({ product: productId })
}

async function syncAllProductEmbeddings(limit = 0): Promise<void> {
  const query = Product.find({ images: { $exists: true, $ne: [] } }).select('_id').sort({ createdAt: -1 })
  if (limit > 0) {
    query.limit(limit)
  }

  const products = await query.lean()

  for (const product of products) {
    await syncProductEmbeddingsById(String(product._id))
  }
}

async function syncMissingProductEmbeddings(limit = 250): Promise<void> {
  const indexedProductIds = await ImageEmbedding.distinct('product')

  const products = await Product.find({
    images: { $exists: true, $ne: [] },
    _id: { $nin: indexedProductIds },
  })
    .select('_id')
    .limit(limit)
    .lean()

  for (const product of products) {
    await syncProductEmbeddingsById(String(product._id))
  }
}

async function ensureCatalogEmbeddings(): Promise<void> {
  if (!catalogSyncPromise) {
    catalogSyncPromise = (async () => {
      const existingEmbeddings = await ImageEmbedding.estimatedDocumentCount()

      if (existingEmbeddings === 0) {
        await syncAllProductEmbeddings()
        return
      }

      await syncMissingProductEmbeddings()
    })()
      .catch((error) => {
        console.error('Initial product embedding sync failed', error)
      })
      .finally(() => {
        catalogSyncPromise = null
      })
  }

  await catalogSyncPromise
}

export const productEmbeddingService = {
  syncProductEmbeddingsById,
  deleteProductEmbeddingsById,
  syncAllProductEmbeddings,
  syncMissingProductEmbeddings,
  ensureCatalogEmbeddings,
}
