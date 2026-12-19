import { Badge } from '@/components/ui/badge'
import { ORDER_STATUS_LABEL, ORDER_STATUS_VARIANT, formatDate, formatPrice, num } from '@/lib/utils'
import type { Order } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

export default function AdminOrdersPage() {
  return (
    <AdminResourcePage<Order>
      config={{
        endpoint: '/admin/orders',
        title: '訂單管理',
        description: '查詢與更新所有訂單狀態。',
        rowKey: (item) => item.id,
        emptyTitle: '尚無訂單',
        columns: [
          {
            header: '訂單',
            render: (item) => <span className="text-text-primary">{item.orderNo ?? item.id}</span>,
          },
          {
            header: '金額',
            render: (item) => <span className="text-gold">{formatPrice(num(item.amount))}</span>,
          },
          {
            header: '狀態',
            render: (item) => (
              <Badge variant={ORDER_STATUS_VARIANT[item.status] ?? 'default'}>
                {ORDER_STATUS_LABEL[item.status] ?? item.status}
              </Badge>
            ),
          },
          {
            header: '物流',
            render: (item) => <span className="text-xs">{item.shipping?.shippingMethod ?? '—'}</span>,
          },
          {
            header: '下單時間',
            render: (item) => <span className="text-xs">{formatDate(item.createdAt)}</span>,
          },
        ],
      }}
    />
  )
}
