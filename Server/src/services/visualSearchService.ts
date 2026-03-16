import fs from 'fs/promises'
import { imageProcessor } from '../utils/imageProcessor'
import { vectorSearch } from '../utils/vectorSearch'
import { VisualSearch } from '../models/VisualSearch'
import { cloudinary } from '../config/cloudinary'
import type { Express } from 'express'
import { productEmbeddingService } from './productEmbeddingService'

export const visualSearchService = {
  async search(file: Express.Multer.File, userId?: string) {
    try {
      // 1. Generate embedding from the local temp file — this must succeed.
      const embedding = await imageProcessor.generateEmbedding(file.path)

      // 2. Fire catalog sync in the background; don't block the search on it.
      productEmbeddingService.ensureCatalogEmbeddings().catch((err) => {
        console.error('[visual-search] background catalog sync failed:', err)
      })

      // 3. Run similarity search against whatever is currently indexed.
      const results = await vectorSearch.findSimilar(embedding)

      // 4. Upload query image to Cloudinary while the file still exists (before finally).
      //    Inner try-catch so a Cloudinary failure never breaks the search response.
      let queryImageUrl: string | null = null
      try {
        const uploaded = await cloudinary.uploader.upload(file.path, { folder: 'visual-search' })
        queryImageUrl = uploaded.secure_url

        await VisualSearch.create({
          user: userId,
          imageUrl: queryImageUrl,
          results: results.map((entry) => ({
            product: entry.product._id,
            score: entry.score,
          })),
        }).catch((err) => console.error('[visual-search] failed to save history:', err))
      } catch (err) {
        console.error('[visual-search] cloudinary upload failed:', err)
      }

      return { queryImageUrl, results }
    } finally {
      await fs.unlink(file.path).catch(() => undefined)
    }
  },

  async getHistory(userId: string) {
    return VisualSearch.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate('results.product', 'name price images stock rating reviewCount')
  },
}
