import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { cloudinary } from '../config/cloudinary'
import fs from 'fs'

export const uploadImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json(ApiResponse.error('No file uploaded'))

  const result = await cloudinary.uploader.upload(req.file.path, { folder: 'products' })
  fs.unlinkSync(req.file.path) // Remove temp file after upload
  res.status(201).json(ApiResponse.success({ url: result.secure_url, publicId: result.public_id }))
})

export const deleteImage = asyncHandler(async (req: Request, res: Response) => {
  const { publicId } = req.body
  await cloudinary.uploader.destroy(publicId)
  res.json(ApiResponse.success(null, 'Image deleted'))
})
