import type { VisualSearchResult } from '@/types/visual-search'
import { Sparkles } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface Props {
  results: VisualSearchResult[]
  loading?: boolean
  hasSearched?: boolean
}

export function SimilarProducts({ results, loading, hasSearched = false }: Props) {
  if (loading) {
    return (
      <p className="inline-flex items-center gap-2 text-sm text-white/70">
        <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
        Searching for similar products...
      </p>
    )
  }

  if (!hasSearched) return null

  if (results.length === 0) return <p className="text-sm text-white/70">No similar products found.</p>

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {results.map(({ product, score }) => (
        <div key={product._id} className="rounded-2xl border border-white/20 bg-black/10 p-3 shadow-lg shadow-black/10">
          {product.images?.[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.images[0]}
              alt={product.name}
              className="mb-3 h-36 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="mb-3 h-36 w-full rounded-xl bg-[linear-gradient(135deg,#8A9A5B30,#ffffff10)]" />
          )}
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium text-white">{product.name}</p>
            <span className="rounded-full border border-white/10 bg-black/15 px-2 py-1 text-[11px] font-semibold text-[var(--color-primary)]">
              {(score * 100).toFixed(1)}% match
            </span>
          </div>
          <p className="mt-1 text-sm text-white/80">{formatCurrency(product.price)}</p>
        </div>
      ))}
    </div>
  )
}
