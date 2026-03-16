import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { Category } from '../models/Category'

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await Category.find()
  res.json(ApiResponse.success(categories))
})

export const getCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findById(req.params.id)
  res.json(ApiResponse.success(category))
})

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.create(req.body)
  res.status(201).json(ApiResponse.success(category, 'Category created'))
})

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(ApiResponse.success(category, 'Category updated'))
})

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  await Category.findByIdAndDelete(req.params.id)
  res.json(ApiResponse.success(null, 'Category deleted'))
})
