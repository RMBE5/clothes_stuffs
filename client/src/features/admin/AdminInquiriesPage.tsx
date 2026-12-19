import { formatDate } from '@/lib/utils'
import type { InquiryPayload } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

interface AdminInquiry extends InquiryPayload {
  id: string
  createdAt?: string
}

export default function AdminInquiriesPage() {
  return (
    <AdminResourcePage<AdminInquiry>
      config={{
        endpoint: '/admin/inquiries',
        title: '詢價管理',
        description: '前台公開提交的商品詢價單。',
        rowKey: (item) => item.id,
        emptyTitle: '尚無詢價',
        columns: [
          {
            header: '姓名',
            render: (item) => <span className="text-text-primary">{item.name}</span>,
          },
          {
            header: '聯絡方式',
            render: (item) => (
              <div className="flex flex-col">
                <span className="text-xs">{item.email}</span>
                <span className="text-xs text-text-muted">{item.phone ?? '—'}</span>
              </div>
            ),
          },
          {
            header: '內容',
            render: (item) => <span className="line-clamp-2 text-xs">{item.message}</span>,
          },
          {
            header: '時間',
            render: (item) => <span className="text-xs">{formatDate(item.createdAt)}</span>,
          },
        ],
      }}
    />
  )
}
