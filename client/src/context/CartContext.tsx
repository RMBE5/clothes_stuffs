import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { ApiError, apiDelete, apiGet, apiPut } from '@/lib/api'
import { CART_STORAGE_KEY } from '@/constants'
import { num } from '@/lib/utils'
import type { CartItem, Product } from '@/types'
import { useAuth } from './AuthContext'

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  isLoading: boolean
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product, quantity?: number) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  removeItem: (productId: string) => Promise<void>
  clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

function readLocalCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as CartItem[]) : []
  } catch {
    return []
  }
}

function writeLocalCart(items: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // localStorage 不可用（隱私模式）時靜默忽略
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuth()
  const [items, setItems] = useState<CartItem[]>(() => readLocalCart())
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  /* 未登入 → 本地儲存；登入 → 以後端 Redis 購物車為準 */
  useEffect(() => {
    if (!isAuthenticated) {
      setItems(readLocalCart())
      return
    }

    let cancelled = false
    setIsLoading(true)

    const sync = async () => {
      try {
        const remote = await apiGet<CartItem[]>('/cart')
        if (!cancelled) setItems(remote ?? [])
      } catch {
        // 後端購物車不可用時，保留本地內容
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void sync()

    return () => {
      cancelled = true
    }
  }, [isAuthenticated, user?.id])

  useEffect(() => {
    if (!isAuthenticated) writeLocalCart(items)
  }, [items, isAuthenticated])

  const addItem = useCallback(
    async (product: Product, quantity = 1) => {
      const safeQuantity = Math.max(1, Math.floor(quantity))

      setItems((prev) => {
        const existing = prev.find((item) => item.productId === product.id)
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + safeQuantity, product }
              : item,
          )
        }
        return [...prev, { productId: product.id, quantity: safeQuantity, product }]
      })

      if (isAuthenticated) {
        try {
          const remote = await apiPut<CartItem[]>('/cart/items', {
            productId: product.id,
            quantity: safeQuantity,
          })
          setItems(remote ?? [])
        } catch (error) {
          throw new ApiError(
            error instanceof ApiError ? error.message : '加入購物車失敗',
            'CART_ADD_FAILED',
          )
        }
      }
    },
    [isAuthenticated],
  )

  const updateQuantity = useCallback(
    async (productId: string, quantity: number) => {
      const safeQuantity = Math.max(1, Math.floor(quantity))

      setItems((prev) =>
        prev.map((item) => (item.productId === productId ? { ...item, quantity: safeQuantity } : item)),
      )

      if (isAuthenticated) {
        try {
          const remote = await apiPut<CartItem[]>('/cart/items', {
            productId,
            quantity: safeQuantity,
          })
          setItems(remote ?? [])
        } catch (error) {
          throw new ApiError(
            error instanceof ApiError ? error.message : '更新數量失敗',
            'CART_UPDATE_FAILED',
          )
        }
      }
    },
    [isAuthenticated],
  )

  const removeItem = useCallback(
    async (productId: string) => {
      setItems((prev) => prev.filter((item) => item.productId !== productId))

      if (isAuthenticated) {
        try {
          const remote = await apiDelete<CartItem[]>(`/cart/items/${productId}`)
          setItems(remote ?? [])
        } catch {
          // 保留本地已移除的狀態
        }
      }
    },
    [isAuthenticated],
  )

  const clearCart = useCallback(async () => {
    setItems([])

    if (isAuthenticated) {
      try {
        await apiDelete('/cart')
      } catch {
        // 忽略
      }
    }
  }, [isAuthenticated])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce(
      (sum, item) => sum + num(item.product?.price) * item.quantity,
      0,
    )

    return {
      items,
      count,
      subtotal,
      isLoading,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }
  }, [items, isLoading, isOpen, openCart, closeCart, addItem, updateQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart 必須在 CartProvider 內使用')
  }
  return context
}
