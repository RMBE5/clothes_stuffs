import { Link, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { useFetch } from '@/hooks/useFetch'
import { formatDate } from '@/lib/utils'
import type { Article } from '@/types'

export default function KnowledgeDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: article, error, isLoading } = useFetch<Article>(slug ? `/articles/${slug}` : null)

  if (isLoading) {
    return (
      <div className="container-page py-12">
        <SkeletonLoader variant="text" />
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-32 text-center">
        <p className="text-sm text-text-secondary">{error ?? '找不到這篇文章'}</p>
        <Button variant="outlineGold" size="sm" asChild>
          <Link to="/knowledge">回到知識庫</Link>
        </Button>
      </div>
    )
  }

  return (
    <article className="container-page py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/knowledge"
          className="inline-flex items-center gap-1 text-xs text-text-muted transition-colors hover:text-gold"
        >
          <ChevronLeft className="size-3.5" />
          知識庫
        </Link>

        <h1 className="mt-4 text-3xl font-semibold text-text-primary">{article.title}</h1>
        <p className="mt-2 text-xs text-text-muted">{formatDate(article.publishedAt)}</p>

        {article.coverImage ? (
          <img
            src={article.coverImage}
            alt=""
            className="mt-6 aspect-16/9 w-full rounded-lg object-cover"
          />
        ) : null}

        <div className="prose-invert mt-8 text-sm leading-loose text-text-secondary">
          {article.content}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outlineGold" size="sm" asChild>
            <Link to="/knowledge">讀更多文章</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
