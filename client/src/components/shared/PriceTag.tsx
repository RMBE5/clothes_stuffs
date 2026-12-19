import { cn, formatPrice, num } from '@/lib/utils'

interface PriceTagProps {
  price: number | string
  originalPrice?: number | string | null
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const SIZE_STYLE = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-2xl',
} as const

export function PriceTag({ price, originalPrice, className, size = 'md' }: PriceTagProps) {
  const current = num(price)
  const original = originalPrice != null ? num(originalPrice) : null
  const hasDiscount = original !== null && original > current
  const percent = hasDiscount ? Math.round((1 - current / original) * 100) : 0

  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span className={cn('font-semibold text-gold', SIZE_STYLE[size])}>{formatPrice(current)}</span>
      {hasDiscount ? (
        <>
          <span className="text-xs text-text-muted line-through">{formatPrice(original)}</span>
          <span className="rounded bg-danger/15 px-1.5 py-0.5 text-[0.6875rem] text-danger">
            {percent}% OFF
          </span>
        </>
      ) : null}
    </div>
  )
}
