import { ImageEmbedding } from '../models/ImageEmbedding'
import { Product } from '../models/Product'

interface FindSimilarOptions {
  limit?: number
  minScore?: number
}

const DEFAULT_LIMIT = 12
const DEFAULT_MIN_SCORE = Number(process.env.VISUAL_SEARCH_MIN_SCORE ?? 0.2)

function cosineSimilarity(left: number[], right: number[]): number {
  if (left.length === 0 || right.length === 0 || left.length !== right.length) {
    return -1
  }

  let dot = 0
  let leftNorm = 0
  let rightNorm = 0

  for (let index = 0; index < left.length; index += 1) {
    const leftValue = left[index]
    const rightValue = right[index]
    dot += leftValue * rightValue
    leftNorm += leftValue * leftValue
    rightNorm += rightValue * rightValue
  }

  const denominator = Math.sqrt(leftNorm) * Math.sqrt(rightNorm)
  if (!Number.isFinite(denominator) || denominator === 0) {
    return -1
  }

  return dot / denominator
}

function toConfidenceScore(cosineScore: number): number {
  return Math.max(0, Math.min(1, (cosineScore + 1) / 2))
}

export const vectorSearch = {
  async findSimilar(embedding: number[], options: FindSimilarOptions = {}) {
    const limit = Math.max(1, options.limit ?? DEFAULT_LIMIT)
    const minScore = Math.max(0, Math.min(1, options.minScore ?? DEFAULT_MIN_SCORE))

    const embeddingDocs = await ImageEmbedding.find({}, { product: 1, embedding: 1 }).lean()
    if (embeddingDocs.length === 0) {
      return []
    }

    const bestScoreByProduct = new Map<string, number>()

    for (const entry of embeddingDocs) {
      const candidate = Array.isArray(entry.embedding) ? entry.embedding : []
      if (candidate.length !== embedding.length || candidate.length === 0) {
        continue
      }

      const cosineScore = cosineSimilarity(embedding, candidate)
      const score = toConfidenceScore(cosineScore)
      if (!Number.isFinite(score)) {
        continue
      }

      const productId = String(entry.product)
      const currentBestScore = bestScoreByProduct.get(productId)
      if (currentBestScore === undefined || score > currentBestScore) {
        bestScoreByProduct.set(productId, score)
      }
    }

    const rankedProductScores = [...bestScoreByProduct.entries()]
      .filter(([, score]) => score >= minScore)
      .sort((left, right) => right[1] - left[1])
      .slice(0, limit)

    if (rankedProductScores.length === 0) {
      return []
    }

    const productIds = rankedProductScores.map(([productId]) => productId)
    const products = await Product.find({ _id: { $in: productIds } }).populate('category', 'name slug')
    const productsById = new Map(products.map((product) => [String(product._id), product]))

    return rankedProductScores
      .map(([productId, score]) => {
        const product = productsById.get(productId)
        if (!product) return null

        return {
          product,
          score: Number(score.toFixed(4)),
        }
      })
      .filter((result): result is { product: (typeof products)[number]; score: number } => Boolean(result))
  },
}

