'use client'

import { useEffect, useState } from 'react'
import { Camera, ImageUp, RefreshCcw, ScanSearch, Sparkles } from 'lucide-react'
import { CameraCapture } from '@/components/visual-search/CameraCapture'
import { DragDropZone } from '@/components/visual-search/DragDropZone'
import { ImageUploader } from '@/components/visual-search/ImageUploader'
import { SimilarProducts } from '@/components/visual-search/SimilarProducts'
import { useVisualSearch } from '@/hooks/useVisualSearch'

export default function VisualSearchPage() {
  const { results, loading, error, search, reset } = useVisualSearch()
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  const handleImage = async (file: File) => {
    const localPreviewUrl = URL.createObjectURL(file)
    setPreviewUrl((currentUrl) => {
      if (currentUrl) URL.revokeObjectURL(currentUrl)
      return localPreviewUrl
    })
    setHasSearched(true)
    await search(file)
  }

  const handleReset = () => {
    setHasSearched(false)
    setPreviewUrl((currentUrl) => {
      if (currentUrl) URL.revokeObjectURL(currentUrl)
      return null
    })
    reset()
  }

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  return (
    <section className="ecom-page space-y-8">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,420px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">AI Discovery</p>
            <h1 className="mt-2 text-3xl font-black text-white">Visual Search</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Upload, drag and drop, or capture a photo to instantly find products that visually match your reference image.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Input Options</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <ImageUp className="h-5 w-5 text-[var(--color-primary)]" />
                3 ready methods
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Current State</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
                {hasSearched ? 'Search in progress or complete' : 'Awaiting image input'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-bold text-white">
              <ScanSearch className="h-5 w-5 text-[var(--color-primary)]" />
              Choose An Image
            </h2>
            <p className="mt-1 text-sm text-white/70">Pick the method that gets your inspiration image into the search flow fastest.</p>
          </div>

          <ImageUploader onUpload={handleImage} />
          <DragDropZone onDrop={handleImage} />
          <CameraCapture onCapture={handleImage} />
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <RefreshCcw className="h-4 w-4" />
            Reset search
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
          <h2 className="inline-flex items-center gap-2 text-lg font-bold text-white">
            <Camera className="h-5 w-5 text-[var(--color-primary)]" />
            Preview
          </h2>
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewUrl} alt="Selected for visual search" className="mt-3 max-h-[320px] w-full rounded-xl object-cover" />
          ) : (
            <p className="mt-3 text-sm text-white/70">Select an image to preview it here before searching.</p>
          )}
        </div>
      </div>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <h2 className="inline-flex items-center gap-2 text-xl font-bold text-white">
          <Sparkles className="h-5 w-5 text-[var(--color-primary)]" />
          Similar Products
        </h2>
        {!hasSearched && !loading ? (
          <p className="mt-2 text-sm text-white/70">Run a visual search to view matching products.</p>
        ) : null}
        <div className="mt-4">
          <SimilarProducts results={results} loading={loading} hasSearched={hasSearched} />
        </div>
      </div>
    </section>
  )
}
