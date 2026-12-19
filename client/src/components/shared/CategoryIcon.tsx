import { cn } from '@/lib/utils'
import type { CategorySlug } from '@/constants'

/**
 * 類別圖示 — 保留舊 `src/components/ui/GoldIcons.tsx` 的金色線條風格。
 * ⚠️ 此處為等比例重繪的簡化版本，實作時應以原始 SVG 覆蓋。
 */
const PATHS: Record<CategorySlug, React.ReactNode> = {
  outerwear: (
    <>
      <path d="M9 4l3 3 3-3 4 2-2 4v10H8V10L6 6l3-2Z" />
      <path d="M12 7v13" />
    </>
  ),
  tops: <path d="M8 4l4 2 4-2 4 3-2.5 3L16 7v13H8V7l-1.5 3L4 7l4-3Z" />,
  bottoms: <path d="M7 3h10l1 18h-4l-2-9-2 9H6L7 3Z" />,
  dresses: <path d="M9 3h6l3 6-4 2 3 10H7l3-10-4-2 3-6Z" />,
  knitwear: (
    <>
      <path d="M8 4l4 2 4-2 4 3-2 3v12H6V10L4 7l4-3Z" />
      <path d="M9 9v10M12 9v10M15 9v10" />
    </>
  ),
  accessories: (
    <>
      <circle cx="7" cy="14" r="4" />
      <circle cx="17" cy="14" r="4" />
      <path d="M11 14h2M7 10V7M17 10V7" />
    </>
  ),
  shoes: <path d="M4 18h16M4 18v-3l5 1 3-3 2 3 6 2v3H4Z" />,
  bags: (
    <>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  jewelry: (
    <>
      <path d="M6 4a6 8 0 0 0 12 0" />
      <circle cx="12" cy="15" r="2" />
    </>
  ),
  'new-arrivals': <path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />,
}

interface CategoryIconProps {
  slug: string
  className?: string
  size?: number
}

export function CategoryIcon({ slug, className, size = 28 }: CategoryIconProps) {
  const path = PATHS[slug as CategorySlug]

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('text-gold', className)}
    >
      {path ?? (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 12h8" />
        </>
      )}
    </svg>
  )
}
