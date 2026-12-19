import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <div className="container-page flex flex-col items-center gap-5 py-32 text-center">
      <p className="font-serif text-6xl text-gold">404</p>
      <p className="text-sm text-text-secondary">找不到這個頁面，可能已被移除或連結有誤。</p>
      <div className="flex gap-3">
        <Button variant="gold" size="sm" asChild>
          <Link to="/">回到首頁</Link>
        </Button>
        <Button variant="outlineGold" size="sm" asChild>
          <Link to="/products">瀏覽商品</Link>
        </Button>
      </div>
    </div>
  )
}
