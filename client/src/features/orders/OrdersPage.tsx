import { Link } from 'react-router-dom'
import { Package } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/shared/EmptyState'
import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { useFetch } from '@/hooks/useFetch'
import {
  ORDER_STATUS_LABEL,
  ORDER_STATUS_VARIANT,
  SHIPPING_METHOD_LABEL,
  formatDate,
  formatPrice,
  num,
} from '@/lib/utils'
import type { Paginated, Order } from '@/types'

export default function OrdersPage() {
  const { data, error, isLoading } = useFetch<Paginated<Order>>('/orders', { page: 1, limit: 20 })

  const orders = data?.items ?? []

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Orders</p>
      <h1 className="section-title mt-2">我的訂單</h1>

      <div className="mt-8">
        {isLoading ? (
          <SkeletonLoader variant="card-list" count={4} />
        ) : error ? (
          <EmptyState
            title="載入訂單失敗"
            description={error}
            action={
              <Button variant="outlineGold" size="sm" asChild>
                <Link to="/login">前往登入</Link>
              </Button>
            }
          />
        ) : orders.length === 0 ? (
          <EmptyState
            title="尚無訂單"
            description="下單後即可在此查詢訂單狀態與物流進度。"
            action={
              <Button variant="gold" size="sm" asChild>
                <Link to="/products">開始選購</Link>
              </Button>
            }
          />
        ) : (
          <ul className="flex flex-col gap-4">
            {orders.map((order) => (
              <li key={order.id} className="card">
                <div className="flex flex-wrap items-center gap-3">
                  <Package className="size-5 text-gold" />
                  <span className="text-sm text-text-primary">訂單 {order.orderNo ?? order.id}</span>
                  <Badge variant={ORDER_STATUS_VARIANT[order.status] ?? 'default'}>
                    {ORDER_STATUS_LABEL[order.status] ?? order.status}
                  </Badge>
                  <span className="ml-auto text-xs text-text-muted">{formatDate(order.createdAt)}</span>
                </div>

                <ul className="mt-4 flex flex-col divide-y divide-white/10">
                  {order.items?.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                      <span className="line-clamp-1 text-text-secondary">
                        {item.productName} × {item.quantity}
                      </span>
                      <span className="shrink-0 text-text-muted">{formatPrice(item.priceAtTime)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs">
                  {order.shipping ? (
                    <span className="text-text-muted">
                      {SHIPPING_METHOD_LABEL[order.shipping.shippingMethod] ?? order.shipping.shippingMethod} ·{' '}
                      {order.shipping.name}
                    </span>
                  ) : null}
                  {order.discountCode ? (
                    <span className="text-gold">折扣碼 {order.discountCode}</span>
                  ) : null}
                  <span className="ml-auto text-base font-semibold text-gold">{formatPrice(num(order.amount))}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
