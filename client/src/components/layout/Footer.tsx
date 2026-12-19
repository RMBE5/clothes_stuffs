import { Link } from 'react-router-dom'

import { CATEGORIES } from '@/constants'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-serif text-lg font-semibold tracking-[0.3em] text-text-primary">
            CLOTHES
          </span>
          <p className="text-xs leading-relaxed text-text-muted">
            精選材質、極簡剪裁、專屬訂製。
            <br />
            自 2018 年起，我們只做值得長穿的衣服。
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <h3 className="text-xs font-medium tracking-widest text-text-primary uppercase">瀏覽</h3>
          <Link to="/products" className="text-xs text-text-muted transition-colors hover:text-gold">
            全部商品
          </Link>
          <Link to="/search" className="text-xs text-text-muted transition-colors hover:text-gold">
            搜尋
          </Link>
          <Link to="/knowledge" className="text-xs text-text-muted transition-colors hover:text-gold">
            知識庫
          </Link>
        </nav>

        <nav className="flex flex-col gap-2">
          <h3 className="text-xs font-medium tracking-widest text-text-primary uppercase">分類</h3>
          {CATEGORIES.slice(0, 5).map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className="text-xs text-text-muted transition-colors hover:text-gold"
            >
              {category.name}
            </Link>
          ))}
        </nav>

        <nav className="flex flex-col gap-2">
          <h3 className="text-xs font-medium tracking-widest text-text-primary uppercase">會員</h3>
          <Link to="/orders" className="text-xs text-text-muted transition-colors hover:text-gold">
            訂單查詢
          </Link>
          <Link to="/messages" className="text-xs text-text-muted transition-colors hover:text-gold">
            客服訊息
          </Link>
          <Link to="/profile" className="text-xs text-text-muted transition-colors hover:text-gold">
            個人資料
          </Link>
        </nav>
      </div>

      <div className="container-page border-t border-white/10 py-5">
        <p className="text-center text-[0.6875rem] text-text-muted">
          © {new Date().getFullYear()} CLOTHES TAIWAN. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
