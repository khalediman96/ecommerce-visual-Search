'use client'

import { useCallback, useState } from 'react'
import { Images } from 'lucide-react'

interface Props {
  onDrop: (file: File) => void
}

export function DragDropZone({ onDrop }: Props) {
  const [dragging, setDragging] = useState(false)

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      setDragging(false)
      const file = e.dataTransfer.files[0]
      if (file?.type.startsWith('image/')) onDrop(file)
    },
    [onDrop]
  )

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
        dragging ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10' : 'border-white/20 bg-black/10'
      }`}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--color-primary)]">
        <Images className="h-5 w-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-white">Drag and drop an image here</p>
      <p className="mt-1 text-xs text-white/65">PNG, JPG, and WEBP files work best for quick recognition.</p>
    </div>
  )
}
