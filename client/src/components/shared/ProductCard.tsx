import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PriceTag } from '@/components/shared/PriceTag'
import { RatingStars } from '@/components/shared/RatingStars'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/hooks/useToast'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  className?: string
  onAddToCart?: (product: Product) => void
}

export function ProductCard({ product, className, onAddToCart }: ProductCardProps) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const image = product.images?.[0]

  const handleAdd = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()

    try {
      await addItem(product, 1)
      toast('已加入購物車', { description: product.name, variant: 'success' })
      onAddToCart?.(product)
    } catch (error) {
      toast('加入購物車失敗', {
        description: error instanceof Error ? error.message : undefined,
        variant: 'error',
      })
    }
  }

  const soldOut = product.stock <= 0 || product.status === 'sold_out'

  return (
    <Link
      to={`/products/${product.slug}`}
      className={cn(
        'group flex flex-col overflow-hidden rounded-lg border bg-bg-card transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-gold/5',
        className,
      )}
    >
      <div className="relative aspect-4/5 overflow-hidden bg-bg-surface">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-xs text-text-muted">
            無圖片
          </div>
        )}

        {soldOut ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60">
            <Badge variant="danger">售罄</Badge>
          </div>
        ) : null}

        {product.category ? (
          <div className="absolute top-3 left-3">
            <Badge variant="gold">{product.category.name}</Badge>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-sm font-medium text-text-primary group-hover:text-gold">
          {product.name}
        </h3>

        <RatingStars value={product.ratingAvg} count={product.ratingCount} />

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <PriceTag price={product.price} size="sm" />
          <Button
            variant="ghost"
            size="icon"
            className="size-9 shrink-0 text-text-muted hover:text-gold"
            onClick={handleAdd}
            disabled={soldOut}
            aria-label={`將 ${product.name} 加入購物車`}
          >
            <ShoppingCart className="size-4" />
          </Button>
        </div>
      </div>
    </Link>
  )
}
