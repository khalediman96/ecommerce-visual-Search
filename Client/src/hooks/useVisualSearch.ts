'use client'

import { useState, useCallback } from 'react'
import { apiClient } from '@/lib/api'
import type { VisualSearchResult, VisualSearchResponse } from '@/types/visual-search'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

export function useVisualSearch() {
  const [results, setResults] = useState<VisualSearchResult[]>([])
  const [queryImageUrl, setQueryImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const search = useCallback(async (image: File) => {
    setLoading(true)
    setError(null)
    try {
      const formData = new FormData()
      formData.append('image', image)
      const { data } = await apiClient.post<ApiResponse<VisualSearchResponse>>('/visual-search', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      setResults(data.data.results)
      setQueryImageUrl(data.data.queryImageUrl)
    } catch {
      setError('Visual search failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setResults([])
    setQueryImageUrl(null)
    setError(null)
  }, [])

  return { results, queryImageUrl, loading, error, search, reset }
}
