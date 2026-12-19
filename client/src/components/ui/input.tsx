import * as React from 'react'

import { cn } from '@/lib/utils'

export function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full rounded-md border border-white/15 bg-bg-surface px-3 py-2 text-sm text-text-primary transition-colors',
        'placeholder:text-text-muted focus-visible:border-gold/60 focus-visible:ring-2 focus-visible:ring-gold/20 focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'aria-invalid:border-danger aria-invalid:ring-danger/20',
        className,
      )}
      {...props}
    />
  )
}
