import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'

import { ProductCard } from '@/components/shared/ProductCard'
import { EmptyState } from '@/components/shared/EmptyState'
import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useFilter } from '@/context/FilterContext'
import { useFetch } from '@/hooks/useFetch'
import { SORT_OPTIONS } from '@/constants'
import type { Paginated, Product } from '@/types'

export default function ProductListPage() {
  const { category, sort, minPrice, maxPrice, setCategory, setSort, setPriceRange } = useFilter()

  const params = useMemo(
    () => ({
      category: category || undefined,
      sort: sort || undefined,
      minPrice: minPrice > 0 ? minPrice : undefined,
      maxPrice: maxPrice > 0 ? maxPrice : undefined,
      page: 1,
      limit: 24,
    }),
    [category, sort, minPrice, maxPrice],
  )

  const { data, error, isLoading } = useFetch<Paginated<Product>>('/products', params)

  const items = data?.items ?? []

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Products</p>
      <h1 className="section-title mt-2">全部商品</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="filter-category" className="text-xs text-text-secondary">
              分類
            </label>
            <Select value={category || 'all'} onValueChange={(value) => setCategory(value === 'all' ? '' : value)}>
              <SelectTrigger id="filter-category">
                <SelectValue placeholder="全部分類" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部分類</SelectItem>
                {['outerwear', 'tops', 'bottoms', 'dresses', 'knitwear', 'accessories', 'shoes', 'bags', 'jewelry'].map(
                  (slug) => (
                    <SelectItem key={slug} value={slug}>
                      {slug}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="filter-sort" className="text-xs text-text-secondary">
              排序
            </label>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger id="filter-sort">
                <SelectValue placeholder="排序方式" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs text-text-secondary">價格區間</span>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={0}
                placeholder="最低"
                aria-label="最低價格"
                defaultValue={minPrice || ''}
                onBlur={(event) => setPriceRange(Number(event.target.value) || 0, maxPrice)}
              />
              <span className="text-text-muted">–</span>
              <Input
                type="number"
                min={0}
                placeholder="最高"
                aria-label="最高價格"
                defaultValue={maxPrice || ''}
                onBlur={(event) => setPriceRange(minPrice, Number(event.target.value) || 0)}
              />
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="self-start text-text-muted"
            onClick={() => {
              setCategory('')
              setSort('newest')
              setPriceRange(0, 0)
            }}
          >
            清除篩選
          </Button>
        </aside>

        <div>
          {isLoading ? (
            <SkeletonLoader count={8} />
          ) : error ? (
            <EmptyState title="載入商品失敗" description={error} />
          ) : items.length === 0 ? (
            <EmptyState
              title="找不到符合條件的商品"
              description="調整篩選條件，或直接瀏覽全部商品。"
              action={
                <Button variant="outlineGold" size="sm" asChild>
                  <Link to="/products">清除篩選</Link>
                </Button>
              }
            />
          ) : (
            <>
              <p className="mb-4 text-xs text-text-muted">共 {data?.total ?? items.length} 件商品</p>
              <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {items.length === 0 && !isLoading && !error ? (
        <div className="hidden">
          <SearchX />
        </div>
      ) : null}
    </div>
  )
}
