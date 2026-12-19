import { formatDate } from '@/lib/utils'
import type { Article } from '@/types'

import { AdminResourcePage } from './AdminResourcePage'

export default function AdminArticlesPage() {
  return (
    <AdminResourcePage<Article>
      config={{
        endpoint: '/admin/articles',
        title: '文章管理',
        description: '知識庫內容與 SEO meta 設定。',
        rowKey: (item) => item.id ?? item.slug,
        emptyTitle: '尚無文章',
        columns: [
          {
            header: '標題',
            render: (item) => <span className="line-clamp-1 text-text-primary">{item.title}</span>,
          },
          {
            header: 'Slug',
            render: (item) => <span className="font-mono text-xs">{item.slug}</span>,
          },
          {
            header: 'SEO 標題',
            render: (item) => (
              <span className="line-clamp-1 text-xs">{item.metaTitle ?? '—'}</span>
            ),
          },
          {
            header: '發布日期',
            render: (item) => <span className="text-xs">{formatDate(item.publishedAt)}</span>,
          },
        ],
      }}
    />
  )
}
