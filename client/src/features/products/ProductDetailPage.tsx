import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertCircle, ChevronLeft, Minus, Plus, ShoppingCart } from 'lucide-react'

import { PriceTag } from '@/components/shared/PriceTag'
import { RatingStars } from '@/components/shared/RatingStars'
import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/hooks/useToast'
import { useFetch } from '@/hooks/useFetch'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, error, isLoading } = useFetch<Product>(slug ? `/products/${slug}` : null)
  const { addItem } = useCart()
  const { toast } = useToast()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  if (isLoading) {
    return (
      <div className="container-page py-12">
        <SkeletonLoader variant="detail" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-32 text-center">
        <AlertCircle className="size-8 text-danger" />
        <p className="text-sm text-text-secondary">{error ?? '找不到這件商品'}</p>
        <Button variant="outlineGold" size="sm" asChild>
          <Link to="/products">回到商品列表</Link>
        </Button>
      </div>
    )
  }

  const soldOut = product.stock <= 0 || product.status === 'sold_out'
  const images = product.images?.length ? product.images : []

  const handleAdd = async () => {
    try {
      await addItem(product, quantity)
      toast('已加入購物車', { description: `${product.name} × ${quantity}`, variant: 'success' })
    } catch (caught) {
      toast('加入購物車失敗', {
        description: caught instanceof Error ? caught.message : undefined,
        variant: 'error',
      })
    }
  }

  return (
    <div className="container-page py-8">
      <nav className="flex items-center gap-1.5 text-xs text-text-muted">
        <Link to="/products" className="inline-flex items-center gap-1 transition-colors hover:text-gold">
          <ChevronLeft className="size-3.5" />
          商品列表
        </Link>
        <span>/</span>
        {product.category ? (
          <>
            <Link
              to={`/products?category=${product.category.slug}`}
              className="transition-colors hover:text-gold"
            >
              {product.category.name}
            </Link>
            <span>/</span>
          </>
        ) : null}
        <span className="text-text-secondary">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <div className="aspect-4/5 overflow-hidden rounded-lg border bg-bg-surface">
            {images[activeImage] ? (
              <img
                src={images[activeImage]}
                alt={product.name}
                className="size-full object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center text-xs text-text-muted">
                無圖片
              </div>
            )}
          </div>

          {images.length > 1 ? (
            <div className="mt-3 flex gap-3">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`size-20 overflow-hidden rounded-md border transition-colors ${
                    index === activeImage ? 'border-gold' : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <img src={image} alt={`${product.name} 圖片 ${index + 1}`} className="size-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-5">
          {product.category ? (
            <span className="text-xs tracking-widest text-gold uppercase">{product.category.name}</span>
          ) : null}

          <h1 className="text-3xl font-semibold text-text-primary">{product.name}</h1>

          <RatingStars value={product.ratingAvg} count={product.ratingCount} size={16} />

          <PriceTag price={product.price} size="lg" />

          <p className="text-sm leading-relaxed text-text-secondary">
            {product.description ?? '這件商品正在準備商品描述。'}
          </p>

          <div className="gold-divider" />

          <div className="flex items-center gap-4 text-sm">
            <span className="text-text-secondary">庫存</span>
            <span className={soldOut ? 'text-danger' : 'text-success'}>
              {soldOut ? '售罄' : `尚有 ${product.stock} 件`}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-text-secondary">數量</span>
            <div className="flex items-center rounded-md border border-white/15">
              <Button
                variant="ghost"
                size="icon"
                className="size-10 rounded-none"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity <= 1}
                aria-label="減少數量"
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-12 text-center text-sm text-text-primary">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="size-10 rounded-none"
                onClick={() => setQuantity((prev) => Math.min(product.stock || 1, prev + 1))}
                disabled={soldOut || quantity >= product.stock}
                aria-label="增加數量"
              >
                <Plus className="size-4" />
              </Button>
            </div>
          </div>

          <Button variant="gold" size="lg" className="mt-2 w-full" onClick={() => void handleAdd()} disabled={soldOut}>
            <ShoppingCart className="size-4" />
            {soldOut ? '已售罄' : '加入購物車'}
          </Button>

          <div className="glass mt-4 flex flex-col gap-1 rounded-md p-4 text-xs text-text-muted">
            <span>• 全站滿 NT$3,000 免運費</span>
            <span>• 黑貓宅配 / 新竹物流，約 2–4 個工作天</span>
            <span>• 七日鑑賞期，無條件退換</span>
            <span>• 單筆小計 {formatPrice(Number(product.price) * quantity)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
