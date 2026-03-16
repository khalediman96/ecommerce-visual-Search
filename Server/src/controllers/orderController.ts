import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { Order } from '../models/Order'

export const getOrders = asyncHandler(async (req: Request, res: Response) => {
  const orders = await Order.find({ user: req.user?.id }).sort({ createdAt: -1 })
  res.json(ApiResponse.success(orders))
})

export const getOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user?.id }).populate('items.product')
  res.json(ApiResponse.success(order))
})

export const createOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.create({ ...req.body, user: req.user?.id })
  res.status(201).json(ApiResponse.success(order, 'Order placed'))
})

export const cancelOrder = asyncHandler(async (req: Request, res: Response) => {
  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, user: req.user?.id, status: 'pending' },
    { status: 'cancelled' },
    { new: true }
  )
  res.json(ApiResponse.success(order, 'Order cancelled'))
})
