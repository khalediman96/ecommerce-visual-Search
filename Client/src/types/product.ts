export interface Product {
  _id: string
  name: string
  description: string
  price: number
  images: string[]
  category: string
  stock: number
  rating: number
  reviewCount: number
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  search?: string
  page?: number
  limit?: number
}
