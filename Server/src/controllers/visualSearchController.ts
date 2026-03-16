import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { visualSearchService } from '../services/visualSearchService'
import { productEmbeddingService } from '../services/productEmbeddingService'

export const searchByImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json(ApiResponse.error('No image provided'))
  }
  const { queryImageUrl, results } = await visualSearchService.search(req.file, req.user?.id)
  res.json(ApiResponse.success({ queryImageUrl, results }))
})

export const getHistory = asyncHandler(async (req: Request, res: Response) => {
  const history = await visualSearchService.getHistory(req.user!.id)
  res.json(ApiResponse.success(history))
})

export const reindexProductEmbeddings = asyncHandler(async (req: Request, res: Response) => {
  const requestedLimit = Number(req.query.limit ?? 0)
  const safeLimit = Number.isFinite(requestedLimit) && requestedLimit > 0 ? requestedLimit : 0

  await productEmbeddingService.syncAllProductEmbeddings(safeLimit)
  res.json(ApiResponse.success(null, 'Product embeddings reindexed'))
})
