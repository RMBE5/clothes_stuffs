import { Link } from 'react-router-dom'

import { EmptyState } from '@/components/shared/EmptyState'
import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { useFetch } from '@/hooks/useFetch'
import { formatDate } from '@/lib/utils'
import type { Article, Paginated } from '@/types'

export default function KnowledgePage() {
  const { data, error, isLoading } = useFetch<Paginated<Article>>('/articles', { page: 1, limit: 20 })

  const articles = data?.items ?? []

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Knowledge</p>
      <h1 className="section-title mt-2">知識庫</h1>
      <p className="section-subtitle mt-2">材質保養、穿搭提案與品牌故事。</p>

      <div className="mt-8">
        {isLoading ? (
          <SkeletonLoader variant="card-list" count={5} />
        ) : error ? (
          <EmptyState title="載入文章失敗" description={error} />
        ) : articles.length === 0 ? (
          <EmptyState title="尚無文章" description="知識庫內容正在整理中。" />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {articles.map((article) => (
              <li key={article.id ?? article.slug}>
                <Link
                  to={`/knowledge/${article.slug}`}
                  className="card flex h-full flex-col gap-3 transition-colors hover:border-gold/40"
                >
                  {article.coverImage ? (
                    <img
                      src={article.coverImage}
                      alt=""
                      loading="lazy"
                      className="aspect-16/9 w-full rounded-md object-cover"
                    />
                  ) : null}
                  <h2 className="text-base font-medium text-text-primary">{article.title}</h2>
                  <p className="line-clamp-2 flex-1 text-sm text-text-secondary">{article.excerpt}</p>
                  <span className="text-xs text-text-muted">{formatDate(article.publishedAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-10 flex justify-center">
        <Button variant="outlineGold" size="sm" asChild>
          <Link to="/messages">有任何疑問？聯絡我們</Link>
        </Button>
      </div>
    </div>
  )
}
