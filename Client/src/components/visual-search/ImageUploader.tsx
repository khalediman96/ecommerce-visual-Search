'use client'

import { useRef } from 'react'
import { ImageUp } from 'lucide-react'

interface Props {
  onUpload: (file: File) => void
}

export function ImageUploader({ onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onUpload(file)
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-surface)] shadow-lg shadow-black/10 transition hover:opacity-90"
      >
        <ImageUp className="h-4 w-4" />
        Upload Image
      </button>
    </div>
  )
}
