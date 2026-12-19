import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { Banner, SiteSettings } from '@/types'

interface HeroBannerProps {
  banner?: Banner | null
  settings?: SiteSettings | null
}

export function HeroBanner({ banner, settings }: HeroBannerProps) {
  const title = banner?.title ?? settings?.heroTitle ?? '精選材質，極簡剪裁'
  const subtitle =
    banner?.subtitle ??
    settings?.heroSubtitle ??
    '每一件都在意料之外又在細節之中，陪你度過台灣的四季。'

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      {banner?.imageUrl ? (
        <img
          src={banner.imageUrl}
          alt=""
          className="absolute inset-0 size-full object-cover opacity-30"
        />
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-br from-bg-base via-bg-base/85 to-gold/10" />

      <div className="container-page relative py-24 md:py-32">
        <p className="section-eyebrow">New Season 2026</p>
        <h1 className="mt-4 max-w-2xl text-4xl leading-tight font-semibold text-text-primary md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-text-secondary md:text-base">
          {subtitle}
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Button variant="gold" size="lg" asChild>
            <Link to="/products">
              立即選購
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button variant="outlineGold" size="lg" asChild>
            <Link to="/knowledge">品牌故事</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
