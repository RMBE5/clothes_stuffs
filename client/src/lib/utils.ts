import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** 合併 Tailwind class（後者覆蓋前者的衝突屬性） */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** 後端 Decimal 欄位可能回傳字串，統一轉為 number */
export function num(value: number | string | null | undefined, fallback = 0): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : fallback
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : fallback
  }
  return fallback
}

/** 金額格式化（NT$） */
export function formatPrice(value: number | string | null | undefined): string {
  return `NT$${num(value).toLocaleString('zh-TW', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`
}

/** 日期格式化 */
export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return '—'
  const date = typeof value === 'string' ? new Date(value) : value
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

/** 訂單狀態 → 中文標籤 */
export const ORDER_STATUS_LABEL: Record<string, string> = {
  pending: '待付款',
  paid: '已付款',
  processing: '處理中',
  shipped: '已出貨',
  completed: '已完成',
  cancelled: '已取消',
  refunded: '已退款',
}

/** 訂單狀態 → 樣式色 */
export const ORDER_STATUS_VARIANT: Record<string, 'default' | 'success' | 'warning' | 'danger' | 'gold'> = {
  pending: 'warning',
  paid: 'success',
  processing: 'default',
  shipped: 'gold',
  completed: 'success',
  cancelled: 'danger',
  refunded: 'danger',
}

/** 物流方式代碼 → 中文 */
export const SHIPPING_METHOD_LABEL: Record<string, string> = {
  black_cat: '黑貓宅配',
  hsinchu: '新竹物流',
  pickup: '門市自取',
}

/** 錯誤物件轉為可顯示訊息 */
export function toErrorMessage(error: unknown, fallback = '發生錯誤，請稍後再試'): string {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'string' && error) return error
  return fallback
}
