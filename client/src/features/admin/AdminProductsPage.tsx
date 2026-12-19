import { Badge } from '@/components/ui/badge'
import { PRODUCT_STATUS_LABEL } from '@/constants'
import { formatPrice, num } from '@/lib/utils'
import type { Category, Product } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

interface AdminProduct extends Product {
  category?: Category | null
}

export default function AdminProductsPage() {
  return (
    <AdminResourcePage<AdminProduct>
      config={{
        endpoint: '/admin/products',
        title: '商品管理',
        description: '上架商品、調整價格與庫存。',
        rowKey: (item) => item.id,
        emptyTitle: '尚無商品',
        columns: [
          {
            header: '商品',
            render: (item) => (
              <div className="flex items-center gap-3">
                {item.images?.[0] ? (
                  <img
                    src={item.images[0]}
                    alt=""
                    loading="lazy"
                    className="size-10 shrink-0 rounded object-cover"
                  />
                ) : (
                  <span className="size-10 shrink-0 rounded bg-bg-surface" />
                )}
                <span className="line-clamp-1 text-text-primary">{item.name}</span>
              </div>
            ),
          },
          {
            header: '分類',
            render: (item) => <span className="text-xs">{item.category?.name ?? '—'}</span>,
          },
          {
            header: '價格',
            render: (item) => <span className="text-gold">{formatPrice(num(item.price))}</span>,
          },
          {
            header: '庫存',
            render: (item) => (
              <Badge variant={item.stock <= 0 ? 'danger' : item.stock <= 5 ? 'warning' : 'default'}>
                {item.stock}
              </Badge>
            ),
          },
          {
            header: '狀態',
            render: (item) => (
              <Badge variant={item.status === 'active' ? 'success' : 'default'}>
                {PRODUCT_STATUS_LABEL[item.status] ?? item.status}
              </Badge>
            ),
          },
        ],
      }}
    />
  )
}
