'use client'

import { cn } from '@/lib/utils'

interface BooleanRadioGroupProps {
  name: string
  value: boolean
  onChange: (value: boolean) => void
  ariaLabel?: string
  trueLabel?: string
  falseLabel?: string
  className?: string
}

export function BooleanRadioGroup({
  name,
  value,
  onChange,
  ariaLabel,
  trueLabel = 'On',
  falseLabel = 'Off',
  className,
}: BooleanRadioGroupProps) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(0,0,0,0.2)_0%,rgba(255,255,255,0.06)_100%)] p-1',
        className
      )}
    >
      <label
        className={cn(
          'inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] transition',
          !value
            ? 'border border-white/20 bg-white/12 text-white'
            : 'border border-transparent text-white/60 hover:text-white/80'
        )}
      >
        <input
          type="radio"
          name={name}
          className="sr-only"
          checked={!value}
          onChange={() => onChange(false)}
        />
        <span
          aria-hidden="true"
          className={cn(
            'h-2.5 w-2.5 rounded-full transition',
            !value ? 'bg-white/85 shadow-[0_0_0_3px_rgba(255,255,255,0.15)]' : 'bg-white/30'
          )}
        />
        {falseLabel}
      </label>

      <label
        className={cn(
          'inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] transition',
          value
            ? 'border border-[var(--color-primary)] bg-[var(--color-primary)]/20 text-[var(--color-primary)]'
            : 'border border-transparent text-white/60 hover:text-white/80'
        )}
      >
        <input
          type="radio"
          name={name}
          className="sr-only"
          checked={value}
          onChange={() => onChange(true)}
        />
        <span
          aria-hidden="true"
          className={cn(
            'h-2.5 w-2.5 rounded-full transition',
            value
              ? 'bg-[var(--color-primary)] shadow-[0_0_0_3px_rgba(138,154,91,0.25)]'
              : 'bg-white/30'
          )}
        />
        {trueLabel}
      </label>
    </div>
  )
}
