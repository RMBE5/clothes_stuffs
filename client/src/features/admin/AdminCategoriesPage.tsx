import { formatPrice } from '@/lib/utils'
import type { Category } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

export default function AdminCategoriesPage() {
  return (
    <AdminResourcePage<Category>
      config={{
        endpoint: '/admin/categories',
        title: '分類管理',
        description: '前台首頁與商品列表使用的分類。',
        rowKey: (item) => item.id,
        emptyTitle: '尚無分類',
        columns: [
          {
            header: '名稱',
            render: (item) => <span className="text-text-primary">{item.name}</span>,
          },
          {
            header: 'Slug',
            render: (item) => <span className="font-mono text-xs">{item.slug}</span>,
          },
          {
            header: '描述',
            render: (item) => (
              <span className="line-clamp-1 text-xs">{item.description ?? '—'}</span>
            ),
          },
          {
            header: '商品數',
            render: (item) => (
              <span className="text-xs">{item.productCount ?? formatPrice(0)}</span>
            ),
          },
        ],
      }}
    />
  )
}
