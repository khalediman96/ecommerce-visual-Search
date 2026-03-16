import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { authService } from '../services/authService'
import { ApiResponse } from '../utils/apiResponse'

export const register = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.register(req.body)
  res.status(201).json(ApiResponse.success(user, 'User registered successfully'))
})

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body)
  res.json(ApiResponse.success(result, 'Login successful'))
})

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.json(ApiResponse.success(null, 'Logged out successfully'))
})

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  await authService.forgotPassword(req.body.email)
  res.json(ApiResponse.success(null, 'Password reset email sent'))
})

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  const token = Array.isArray(req.params.token) ? req.params.token[0] : req.params.token
  await authService.resetPassword(token, req.body.password)
  res.json(ApiResponse.success(null, 'Password reset successful'))
})
