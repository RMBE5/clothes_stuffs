import { AlertCircle, DollarSign, Package, ShoppingBag, Users } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useFetch } from '@/hooks/useFetch'
import { ORDER_STATUS_LABEL, ORDER_STATUS_VARIANT, formatDate, formatPrice, num } from '@/lib/utils'
import type { Order, Product } from '@/types'

interface DashboardStats {
  totalProducts?: number
  totalOrders?: number
  totalUsers?: number
  totalRevenue?: number | string
  pendingOrders?: number
  recentOrders?: Order[]
  lowStockProducts?: Product[]
}

export default function AdminDashboardPage() {
  const { data, error, isLoading } = useFetch<DashboardStats>('/admin/dashboard')

  const cards = [
    {
      label: '商品總數',
      value: data?.totalProducts ?? 0,
      icon: Package,
    },
    {
      label: '訂單總數',
      value: data?.totalOrders ?? 0,
      icon: ShoppingBag,
    },
    {
      label: '會員總數',
      value: data?.totalUsers ?? 0,
      icon: Users,
    },
    {
      label: '累計營收',
      value: formatPrice(num(data?.totalRevenue)),
      icon: DollarSign,
    },
  ]

  return (
    <div>
      <p className="section-eyebrow">Admin</p>
      <h1 className="section-title mt-2">儀表板</h1>

      {error ? (
        <p className="mt-6 flex items-center gap-2 text-sm text-danger">
          <AlertCircle className="size-4" />
          {error}
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm font-normal text-text-secondary">
                <card.icon className="size-4 text-gold" />
                {card.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-text-primary">
                {isLoading ? '—' : card.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>最新訂單</CardTitle>
          </CardHeader>
          <CardContent>
            {(data?.recentOrders ?? []).length === 0 ? (
              <p className="text-sm text-text-muted">尚無訂單</p>
            ) : (
              <ul className="flex flex-col divide-y divide-white/10">
                {(data?.recentOrders ?? []).map((order) => (
                  <li key={order.id} className="flex items-center gap-3 py-2.5 text-sm">
                    <span className="flex-1 truncate text-text-secondary">{order.orderNo ?? order.id}</span>
                    <Badge variant={ORDER_STATUS_VARIANT[order.status] ?? 'default'}>
                      {ORDER_STATUS_LABEL[order.status] ?? order.status}
                    </Badge>
                    <span className="text-gold">{formatPrice(num(order.amount))}</span>
                    <span className="text-xs text-text-muted">{formatDate(order.createdAt)}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>庫存偏低</CardTitle>
          </CardHeader>
          <CardContent>
            {(data?.lowStockProducts ?? []).length === 0 ? (
              <p className="text-sm text-text-muted">庫存狀況良好</p>
            ) : (
              <ul className="flex flex-col divide-y divide-white/10">
                {(data?.lowStockProducts ?? []).map((product) => (
                  <li key={product.id} className="flex items-center gap-3 py-2.5 text-sm">
                    <span className="flex-1 truncate text-text-secondary">{product.name}</span>
                    <Badge variant={product.stock <= 0 ? 'danger' : 'warning'}>
                      {product.stock <= 0 ? '售罄' : `剩 ${product.stock}`}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
