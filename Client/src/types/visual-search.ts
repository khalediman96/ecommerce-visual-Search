import type { Product } from './product'

export interface VisualSearchResult {
  product: Product
  score: number
}

export interface VisualSearchResponse {
  queryImageUrl: string | null
  results: VisualSearchResult[]
}

export interface VisualSearchHistory {
  _id: string
  user: string
  imageUrl: string
  results: VisualSearchResult[]
  createdAt: string
}
