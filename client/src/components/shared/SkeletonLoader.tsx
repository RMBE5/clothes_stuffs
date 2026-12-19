import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface SkeletonLoaderProps {
  variant?: 'card-grid' | 'card-list' | 'detail' | 'text'
  count?: number
  className?: string
}

export function SkeletonLoader({ variant = 'card-grid', count = 4, className }: SkeletonLoaderProps) {
  if (variant === 'text') {
    return (
      <div className={cn('flex flex-col gap-2', className)}>
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    )
  }

  if (variant === 'card-list') {
    return (
      <div className={cn('flex flex-col gap-4', className)}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="flex gap-4">
            <Skeleton className="h-32 w-24 rounded-md" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/4" />
              <Skeleton className="h-4 w-1/5" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (variant === 'detail') {
    return (
      <div className={cn('grid gap-8 md:grid-cols-2', className)}>
        <Skeleton className="aspect-4/5 w-full rounded-lg" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="h-10 w-1/3" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-11 w-40" />
        </div>
      </div>
    )
  }

  return (
    <div className={cn('grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4', className)}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex flex-col gap-3">
          <Skeleton className="aspect-4/5 w-full rounded-lg" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-3 w-2/5" />
          <Skeleton className="h-4 w-1/4" />
        </div>
      ))}
    </div>
  )
}
