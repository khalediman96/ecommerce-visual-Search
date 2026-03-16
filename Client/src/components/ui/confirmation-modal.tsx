'use client'

import { useEffect, useId, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ConfirmationModalProps {
  isOpen: boolean
  title: string
  description: string
  children?: ReactNode
  eyebrow?: string
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'default' | 'danger'
  closeOnBackdropClick?: boolean
  confirmDisabled?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmationModal({
  isOpen,
  title,
  description,
  children,
  eyebrow = 'Confirm Action',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'default',
  closeOnBackdropClick = true,
  confirmDisabled = false,
  onConfirm,
  onCancel,
}: ConfirmationModalProps) {
  const [mounted, setMounted] = useState(false)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel()
      }
    }

    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousBodyOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onCancel])

  if (!mounted || !isOpen) return null

  const confirmButtonClassName =
    tone === 'danger'
      ? 'rounded-full border border-red-300/70 bg-red-500/15 px-4 py-2 text-sm font-semibold text-red-100 transition-colors hover:bg-red-500/25'
      : 'rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-surface)] transition-opacity hover:opacity-90'

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0D1418]/75 px-4 backdrop-blur-sm"
      role="presentation"
      onClick={() => {
        if (closeOnBackdropClick) {
          onCancel()
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[linear-gradient(155deg,#2A363D_0%,#36454F_56%,#2D3A42_100%)] p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">{eyebrow}</p>
        <h2 id={titleId} className="mt-2 text-2xl font-black text-white">
          {title}
        </h2>
        <p id={descriptionId} className="mt-2 text-sm text-white/75">
          {description}
        </p>

        {children ? <div className="mt-4">{children}</div> : null}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={confirmDisabled}
            className={`${confirmButtonClassName} disabled:cursor-not-allowed disabled:opacity-55`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
