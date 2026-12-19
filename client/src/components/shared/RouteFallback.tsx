import { cn } from '@/lib/utils'

export function RouteFallback({ className }: { className?: string }) {
  return (
    <div className={cn('flex min-h-[60vh] items-center justify-center', className)}>
      <div className="spinner size-8" role="status" aria-label="載入中" />
    </div>
  )
}
