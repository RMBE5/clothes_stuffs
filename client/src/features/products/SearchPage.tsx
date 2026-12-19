import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'

import { ProductCard } from '@/components/shared/ProductCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDebounce } from '@/hooks/useDebounce'
import { useFetch } from '@/hooks/useFetch'
import type { Paginated, Product } from '@/types'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const initialKeyword = searchParams.get('q') ?? ''

  const [keyword, setKeyword] = useState(initialKeyword)
  const debounced = useDebounce(keyword, 350)

  useEffect(() => {
    setKeyword(initialKeyword)
  }, [initialKeyword])

  const { data, error, isLoading } = useFetch<Paginated<Product>>(
    debounced.trim() ? '/products' : null,
    { q: debounced.trim() || undefined, limit: 24, page: 1 },
  )

  const items = data?.items ?? []

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Search</p>
      <h1 className="section-title mt-2">搜尋商品</h1>

      <form
        className="mt-8 flex max-w-xl gap-2"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted" />
          <Input
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="輸入關鍵字…"
            aria-label="搜尋關鍵字"
            className="pl-9"
          />
        </div>
        <Button variant="gold">搜尋</Button>
      </form>

      <div className="mt-8">
        {isLoading ? (
          <SkeletonLoader count={8} />
        ) : error ? (
          <EmptyState title="搜尋失敗" description={error} />
        ) : items.length === 0 ? (
          <EmptyState
            title="查無符合的商品"
            description={debounced ? `找不到與「${debounced}」相關的商品。` : '請輸入關鍵字開始搜尋。'}
          />
        ) : (
          <>
            <p className="mb-4 text-xs text-text-muted">找到 {data?.total ?? items.length} 件商品</p>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
