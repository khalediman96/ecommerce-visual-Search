'use client'

import { useRef, useCallback, useEffect, useState } from 'react'
import { Camera, Play, ScanSearch } from 'lucide-react'

interface Props {
  onCapture: (file: File) => void
}

export function CameraCapture({ onCapture }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [cameraReady, setCameraReady] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) videoRef.current.srcObject = stream
      setCameraReady(true)
      setCameraError(null)
    } catch {
      setCameraReady(false)
      setCameraError('Camera access was blocked. Please allow camera permissions and try again.')
    }
  }, [])

  const capture = useCallback(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, canvas.width, canvas.height)
    canvas.toBlob((blob) => {
      if (blob) onCapture(new File([blob], 'capture.jpg', { type: 'image/jpeg' }))
    }, 'image/jpeg')
  }, [onCapture])

  useEffect(() => {
    return () => {
      const stream = videoRef.current?.srcObject
      if (stream instanceof MediaStream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-black/10 p-4">
      <div>
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-white">
          <Camera className="h-4 w-4 text-[var(--color-primary)]" />
          Live Camera Capture
        </p>
        <p className="mt-1 text-xs text-white/65">Use your webcam to search with a live snapshot instead of uploading a file.</p>
      </div>

      <video ref={videoRef} autoPlay className="aspect-video w-full rounded-xl border border-white/10 bg-black/25 object-cover" />
      <canvas ref={canvasRef} className="hidden" width={640} height={480} />
      {cameraError ? <p className="text-xs text-red-200">{cameraError}</p> : null}
      {!cameraError && !cameraReady ? <p className="text-xs text-white/65">Start the camera to preview your scene before capturing.</p> : null}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={startCamera}
          className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-[var(--color-primary)]"
        >
          <Play className="h-4 w-4" />
          Start Camera
        </button>
        <button
          type="button"
          onClick={capture}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90"
        >
          <ScanSearch className="h-4 w-4" />
          Capture
        </button>
      </div>
    </div>
  )
}
