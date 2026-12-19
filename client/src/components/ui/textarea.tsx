import * as React from 'react'

import { cn } from '@/lib/utils'

export function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-24 w-full rounded-md border border-white/15 bg-bg-surface px-3 py-2 text-sm text-text-primary transition-colors',
        'placeholder:text-text-muted focus-visible:border-gold/60 focus-visible:ring-2 focus-visible:ring-gold/20 focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
