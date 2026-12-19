import { RouterProvider } from 'react-router-dom'

import { router } from './router'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'

/**
 * Provider 由外而內：
 *   Toast   — 不依賴其他 provider
 *   Auth    — 提供 user / token
 *   Cart    — 需要 Auth 的 userId 以同步購物車至後端
 *   Router  — 需要上述 context，故置於最內層
 * FilterProvider 置於 StoreLayout 內（需使用 useSearchParams，必須在 Router 之下）
 */
export function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
