export const APP_NAME = 'VisualShop'
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api'

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  PRODUCTS: '/products',
  CATEGORIES: '/categories',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  VISUAL_SEARCH: '/visual-search',
  PROFILE: '/profile',
  WISHLIST: '/wishlist',
  SETTINGS: '/settings',
} as const

export const PAGINATION_LIMIT = 20
export const MAX_UPLOAD_SIZE_MB = 10
