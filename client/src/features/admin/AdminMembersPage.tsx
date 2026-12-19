import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import type { User } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

export default function AdminMembersPage() {
  return (
    <AdminResourcePage<User>
      config={{
        endpoint: '/admin/members',
        title: '會員管理',
        description: '檢視會員帳號與角色。',
        rowKey: (item) => item.id,
        emptyTitle: '尚無會員',
        columns: [
          {
            header: '姓名',
            render: (item) => <span className="text-text-primary">{item.name ?? '—'}</span>,
          },
          {
            header: '電子郵件',
            render: (item) => <span className="text-xs">{item.email}</span>,
          },
          {
            header: '角色',
            render: (item) => (
              <Badge variant={item.role === 'admin' ? 'gold' : 'default'}>
                {item.role === 'admin' ? '管理員' : '會員'}
              </Badge>
            ),
          },
          {
            header: '登入方式',
            render: (item) => <span className="text-xs">{item.provider ?? '電子郵件'}</span>,
          },
          {
            header: '加入時間',
            render: (item) => <span className="text-xs">{formatDate(item.createdAt)}</span>,
          },
        ],
      }}
    />
  )
}
