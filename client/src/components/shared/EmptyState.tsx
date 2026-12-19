import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-white/15 py-16 text-center',
        className,
      )}
    >
      <p className="text-base font-medium text-text-primary">{title}</p>
      {description ? <p className="max-w-md text-sm text-text-secondary">{description}</p> : null}
      {action}
    </div>
  )
}
