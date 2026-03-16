import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { productService } from '../services/productService'

function getParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] : (value ?? '')
}

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const result = await productService.getAll(req.query)
  res.json(ApiResponse.success(result))
})

export const getProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await productService.getById(getParam(req.params.id))
  res.json(ApiResponse.success(product))
})

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await productService.create(req.body)
  res.status(201).json(ApiResponse.success(product, 'Product created'))
})

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await productService.update(getParam(req.params.id), req.body)
  res.json(ApiResponse.success(product, 'Product updated'))
})

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  await productService.delete(getParam(req.params.id))
  res.json(ApiResponse.success(null, 'Product deleted'))
})
