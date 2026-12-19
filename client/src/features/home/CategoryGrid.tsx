import { Link } from 'react-router-dom'

import { CategoryIcon } from '@/components/shared/CategoryIcon'
import type { Category } from '@/types'

interface CategoryGridProps {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  if (categories.length === 0) return null

  return (
    <section className="container-page py-16">
      <p className="section-eyebrow">Categories</p>
      <h2 className="section-title mt-2">商品分類</h2>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((category) => (
          <Link
            key={category.id ?? category.slug}
            to={`/products?category=${category.slug}`}
            className="group flex flex-col items-center gap-3 rounded-lg border bg-bg-card p-6 transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-gold/5"
          >
            <CategoryIcon slug={category.slug} size={34} />
            <span className="text-sm text-text-primary group-hover:text-gold">{category.name}</span>
            {typeof category.productCount === 'number' ? (
              <span className="text-xs text-text-muted">{category.productCount} 件</span>
            ) : null}
          </Link>
        ))}
      </div>
    </section>
  )
}
