/**
 * 類別 slug — 需與後端 `categories` 表的 slug 保持一致。
 * 對應舊 `src/components/ui/GoldIcons.tsx` 的 CATEGORIES 陣列（移出至 constants/）。
 */
export const CATEGORIES = [
  { slug: 'outerwear', name: '外套' },
  { slug: 'tops', name: '上衣' },
  { slug: 'bottoms', name: '下裝' },
  { slug: 'dresses', name: '洋裝' },
  { slug: 'knitwear', name: '針織' },
  { slug: 'accessories', name: '配件' },
  { slug: 'shoes', name: '鞋履' },
  { slug: 'bags', name: '包袋' },
  { slug: 'jewelry', name: '珠寶' },
  { slug: 'new-arrivals', name: '新品' },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']

export const SORT_OPTIONS = [
  { value: 'newest', label: '最新上架' },
  { value: 'price_asc', label: '價格由低到高' },
  { value: 'price_desc', label: '價格由高到低' },
  { value: 'rating', label: '評分最高' },
] as const

export const PRODUCT_STATUS_LABEL: Record<string, string> = {
  active: '販售中',
  draft: '草稿',
  archived: '已封存',
  sold_out: '售罄',
}

export const CART_STORAGE_KEY = 'clothes_cart'

export const OAUTH_PROVIDERS = [
  { id: 'google', label: 'Google' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'line', label: 'LINE' },
] as const

export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number]['id']
