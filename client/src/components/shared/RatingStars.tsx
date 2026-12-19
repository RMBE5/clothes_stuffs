import { Star } from 'lucide-react'

import { cn, num } from '@/lib/utils'

interface RatingStarsProps {
  value: number
  count?: number
  size?: number
  showCount?: boolean
  className?: string
}

export function RatingStars({ value, count, size = 14, showCount = true, className }: RatingStarsProps) {
  const rating = Math.min(5, Math.max(0, num(value)))
  const rounded = Math.round(rating)

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5" aria-label={`評分 ${rating.toFixed(1)} / 5`}>
        {[1, 2, 3, 4, 5].map((index) => (
          <Star
            key={index}
            style={{ width: size, height: size }}
            className={cn(
              'shrink-0',
              index <= rounded ? 'fill-gold text-gold' : 'fill-transparent text-white/20',
            )}
          />
        ))}
      </div>
      {showCount && count !== undefined ? (
        <span className="text-xs text-text-muted">({count})</span>
      ) : null}
    </div>
  )
}
