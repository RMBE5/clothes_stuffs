import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { EmptyState } from '@/components/shared/EmptyState'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/hooks/useToast'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart, updateQuantity, removeItem, clearCart } = useCart()
  const { toast } = useToast()

  const handleQuantity = async (productId: string, quantity: number) => {
    try {
      await updateQuantity(productId, quantity)
    } catch (error) {
      toast('更新數量失敗', {
        description: error instanceof Error ? error.message : undefined,
        variant: 'error',
      })
    }
  }

  const handleRemove = async (productId: string, name: string) => {
    await removeItem(productId)
    toast('已移除商品', { description: name, variant: 'info' })
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? undefined : closeCart())}>
      <SheetContent side="right" className="w-full max-w-md p-0">
        <SheetHeader className="pb-4">
          <SheetTitle>購物車</SheetTitle>
          <SheetDescription>{count > 0 ? `共 ${count} 件商品` : '您的購物車是空的'}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <EmptyState
              title="購物車是空的"
              description="挑選喜愛的商品，加入購物車即可開始結帳。"
              action={
                <Button variant="outlineGold" size="sm" asChild>
                  <Link to="/products" onClick={closeCart}>
                    前往選購
                  </Link>
                </Button>
              }
              className="border-0 py-10"
            />
          ) : (
            <ul className="flex flex-col divide-y divide-white/10">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-4">
                  <Link
                    to={`/products/${item.product.slug}`}
                    onClick={closeCart}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-md bg-bg-surface"
                  >
                    {item.product.images?.[0] ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    ) : null}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <Link
                      to={`/products/${item.product.slug}`}
                      onClick={closeCart}
                      className="line-clamp-2 text-sm text-text-primary hover:text-gold"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-xs text-gold">{formatPrice(item.product.price)}</p>

                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center rounded-md border border-white/15">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 rounded-none"
                          onClick={() => void handleQuantity(item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="減少數量"
                        >
                          <Minus className="size-3.5" />
                        </Button>
                        <span className="w-8 text-center text-sm text-text-primary">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 rounded-none"
                          onClick={() => void handleQuantity(item.productId, item.quantity + 1)}
                          aria-label="增加數量"
                        >
                          <Plus className="size-3.5" />
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 text-text-muted hover:text-danger"
                        onClick={() => void handleRemove(item.productId, item.product.name)}
                        aria-label={`移除 ${item.product.name}`}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <SheetFooter>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">小計</span>
              <span className="text-lg font-semibold text-gold">{formatPrice(subtotal)}</span>
            </div>
            <Button variant="gold" className="w-full" asChild>
              <Link to="/checkout" onClick={closeCart}>
                前往結帳
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="w-full text-text-muted" onClick={() => void clearCart()}>
              清空購物車
            </Button>
          </SheetFooter>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
