import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { User } from '../models/User'

export const getMe = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findById(req.user?.id).select('-password')
  res.json(ApiResponse.success(user))
})

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate(req.user?.id, req.body, { new: true, runValidators: true }).select('-password')
  res.json(ApiResponse.success(user, 'Profile updated'))
})

export const deleteAccount = asyncHandler(async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.user?.id)
  res.json(ApiResponse.success(null, 'Account deleted'))
})
