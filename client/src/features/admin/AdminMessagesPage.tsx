import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import type { Conversation } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

export default function AdminMessagesPage() {
  return (
    <AdminResourcePage<Conversation>
      config={{
        endpoint: '/admin/messages',
        title: '客服管理',
        description: '處理會員諮詢對話。',
        rowKey: (item) => item.id,
        emptyTitle: '尚無對話',
        columns: [
          {
            header: '對話',
            render: (item) => <span className="font-mono text-xs">{item.id}</span>,
          },
          {
            header: '狀態',
            render: (item) => (
              <Badge variant={item.status === 'open' ? 'warning' : item.status === 'closed' ? 'default' : 'gold'}>
                {item.status}
              </Badge>
            ),
          },
          {
            header: '未讀',
            render: (item) => <span className="text-xs">{item.unreadCount ?? 0}</span>,
          },
          {
            header: '最後訊息',
            render: (item) => <span className="text-xs">{formatDate(item.lastMessageAt)}</span>,
          },
        ],
      }}
    />
  )
}
