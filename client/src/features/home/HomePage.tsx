import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'

import { CategoryGrid } from '@/features/home/CategoryGrid'
import { HeroBanner } from '@/features/home/HeroBanner'
import { ProductCard } from '@/components/shared/ProductCard'
import { SkeletonLoader } from '@/components/shared/SkeletonLoader'
import { Button } from '@/components/ui/button'
import { useFetch } from '@/hooks/useFetch'
import type { HomeAggregate } from '@/types'

export default function HomePage() {
  const { data, error, isLoading } = useFetch<HomeAggregate>('/home')

  if (isLoading) {
    return (
      <div>
        <div className="h-96 animate-pulse bg-white/5" />
        <div className="container-page py-16">
          <SkeletonLoader count={8} />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-32 text-center">
        <AlertCircle className="size-8 text-danger" />
        <p className="text-sm text-text-secondary">{error}</p>
        <Button variant="outlineGold" size="sm" asChild>
          <Link to="/products">直接瀏覽商品</Link>
        </Button>
      </div>
    )
  }

  const featured = data?.featured ?? []
  const flashSale = data?.flashSale ?? []

  return (
    <div>
      <HeroBanner banner={data?.banners?.[0]} settings={data?.settings} />

      <CategoryGrid categories={data?.categories ?? []} />

      <section className="container-page py-16">
        <div className="flex items-end justify-between">
          <div>
            <p className="section-eyebrow">Featured</p>
            <h2 className="section-title mt-2">精選商品</h2>
          </div>
          <Link to="/products" className="text-xs text-text-muted transition-colors hover:text-gold">
            查看全部 →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {flashSale.length > 0 ? (
        <section className="border-y border-white/10 bg-bg-surface py-16">
          <div className="container-page">
            <div className="flex items-end justify-between">
              <div>
                <p className="section-eyebrow">Flash Sale</p>
                <h2 className="section-title mt-2">限時特賣</h2>
              </div>
              <span className="text-xs text-gold">數量有限，手慢無</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
              {flashSale.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  )
}
