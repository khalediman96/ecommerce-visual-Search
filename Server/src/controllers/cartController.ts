import type { Request, Response } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { ApiResponse } from '../utils/apiResponse'
import { Cart } from '../models/Cart'

export const getCart = asyncHandler(async (req: Request, res: Response) => {
  const cart = await Cart.findOne({ user: req.user?.id }).populate('items.product')
  res.json(ApiResponse.success(cart))
})

export const addToCart = asyncHandler(async (req: Request, res: Response) => {
  const { productId, quantity, price } = req.body
  let cart = await Cart.findOne({ user: req.user?.id })
  if (!cart) cart = await Cart.create({ user: req.user?.id, items: [], total: 0 })

  const existingIndex = cart.items.findIndex((i) => i.product.toString() === productId)
  if (existingIndex >= 0) {
    cart.items[existingIndex].quantity += quantity
  } else {
    cart.items.push({ product: productId, quantity, price })
  }
  cart.total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  await cart.save()
  res.json(ApiResponse.success(cart, 'Item added to cart'))
})

export const removeFromCart = asyncHandler(async (req: Request, res: Response) => {
  const cart = await Cart.findOne({ user: req.user?.id })
  if (cart) {
    cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId) as typeof cart.items
    cart.total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    await cart.save()
  }
  res.json(ApiResponse.success(cart, 'Item removed from cart'))
})

export const clearCart = asyncHandler(async (req: Request, res: Response) => {
  await Cart.findOneAndUpdate({ user: req.user?.id }, { items: [], total: 0 })
  res.json(ApiResponse.success(null, 'Cart cleared'))
})
