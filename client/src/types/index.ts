/** 統一 API 回應格式 — 對應 backend.md / transformation.md §6.1 */
export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiErrorPayload {
  code: string
  message: string
  details?: unknown
}

export interface ApiFailure {
  success: false
  error: ApiErrorPayload
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

/** 分頁回應 */
export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export type UserRole = 'admin' | 'customer'

export interface User {
  id: string
  email: string
  name: string | null
  role: UserRole
  provider: string | null
  createdAt?: string
}

export interface Category {
  id: string
  slug: string
  name: string
  description?: string | null
  imageUrl?: string | null
  productCount?: number
}

export type ProductStatus = 'active' | 'draft' | 'archived' | 'sold_out'

export interface Product {
  id: string
  slug: string
  name: string
  description?: string | null
  /** Prisma Decimal 可能序列化成字串 */
  price: number | string
  images: string[]
  categoryId?: string | null
  category?: Category | null
  stock: number
  status: ProductStatus
  ratingAvg: number
  ratingCount: number
  createdAt?: string
}

export interface CartItem {
  productId: string
  quantity: number
  product: Product
}

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'completed'
  | 'cancelled'
  | 'refunded'

export type ShippingMethod = 'black_cat' | 'hsinchu' | 'pickup'

export interface ShippingInfo {
  name: string
  phone: string
  address: string
  shippingMethod: ShippingMethod
  note?: string | null
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  priceAtTime: number | string
  image?: string | null
}

export interface Order {
  id: string
  orderNo?: string | null
  status: OrderStatus
  amount: number | string
  discountCode?: string | null
  discountAmount?: number | string
  items: OrderItem[]
  shipping?: ShippingInfo | null
  checkoutUrl?: string | null
  createdAt: string
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt?: string | null
  content: string
  coverImage?: string | null
  metaTitle?: string | null
  metaDescription?: string | null
  publishedAt?: string | null
}

export type DiscountType = 'percentage' | 'fixed_amount' | 'free_shipping'

export interface DiscountValidation {
  code: string
  valid: boolean
  discountType?: DiscountType
  discountAmount: number
  message?: string
}

export interface ShippingOption {
  code: ShippingMethod
  label: string
  price: number
}

export interface SiteSettings {
  logoUrl?: string | null
  siteName?: string | null
  heroTitle?: string | null
  heroSubtitle?: string | null
  shippingOptions?: ShippingOption[]
  announcement?: string | null
}

export interface Banner {
  id: string
  title: string
  subtitle?: string | null
  imageUrl?: string | null
  link?: string | null
}

export interface HomeAggregate {
  banners: Banner[]
  categories: Category[]
  featured: Product[]
  flashSale: Product[]
  settings: SiteSettings | null
}

export interface InquiryPayload {
  name: string
  email: string
  phone?: string
  message: string
}

export interface Conversation {
  id: string
  status: string
  lastMessageAt?: string | null
  unreadCount?: number
}

export interface ChatMessage {
  id: string
  conversationId: string
  content: string
  isFromStaff: boolean
  createdAt: string
}
