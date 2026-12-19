import { Badge } from '@/components/ui/badge'
import { formatPrice, num } from '@/lib/utils'
import type { DiscountType } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

interface AdminDiscountCode {
  id: string
  code: string
  discountType: DiscountType
  discountValue?: number | string
  isActive: boolean
  usedCount: number
  maxUses?: number | null
  minOrderAmount?: number | string
}

const TYPE_LABEL: Record<string, string> = {
  percentage: '百分比',
  fixed_amount: '固定金額',
  free_shipping: '免運費',
}

export default function AdminDiscountsPage() {
  return (
    <AdminResourcePage<AdminDiscountCode>
      config={{
        endpoint: '/admin/discounts',
        title: '折扣碼管理',
        description: '建立、停用與追蹤折扣碼使用次數。',
        rowKey: (item) => item.id ?? item.code,
        emptyTitle: '尚無折扣碼',
        columns: [
          {
            header: '折扣碼',
            render: (item) => <span className="font-mono text-gold">{item.code}</span>,
          },
          {
            header: '類型',
            render: (item) => <span className="text-xs">{TYPE_LABEL[item.discountType] ?? item.discountType}</span>,
          },
          {
            header: '面額',
            render: (item) => (
              <span className="text-xs">
                {item.discountType === 'percentage'
                  ? `${num(item.discountValue)}%`
                  : item.discountType === 'free_shipping'
                    ? '免運費'
                    : formatPrice(num(item.discountValue))}
              </span>
            ),
          },
          {
            header: '使用次數',
            render: (item) => (
              <span className="text-xs">
                {item.usedCount}
                {item.maxUses ? ` / ${item.maxUses}` : ''}
              </span>
            ),
          },
          {
            header: '最低消費',
            render: (item) => <span className="text-xs">{formatPrice(num(item.minOrderAmount))}</span>,
          },
          {
            header: '狀態',
            render: (item) => (
              <Badge variant={item.isActive ? 'success' : 'default'}>{item.isActive ? '啟用' : '停用'}</Badge>
            ),
          },
        ],
      }}
    />
  )
}
