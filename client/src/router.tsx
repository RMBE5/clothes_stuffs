import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'

import { AdminLayout } from '@/components/layout/AdminLayout'
import { StoreLayout } from '@/components/layout/StoreLayout'
import { RouteFallback } from '@/components/shared/RouteFallback'

const HomePage = lazy(() => import('@/features/home/HomePage'))
const ProductListPage = lazy(() => import('@/features/products/ProductListPage'))
const ProductDetailPage = lazy(() => import('@/features/products/ProductDetailPage'))
const SearchPage = lazy(() => import('@/features/products/SearchPage'))
const CheckoutPage = lazy(() => import('@/features/checkout/CheckoutPage'))
const OrdersPage = lazy(() => import('@/features/orders/OrdersPage'))
const LoginPage = lazy(() => import('@/features/auth/LoginPage'))
const SignupPage = lazy(() => import('@/features/auth/SignupPage'))
const AuthCallbackPage = lazy(() => import('@/features/auth/AuthCallbackPage'))
const KnowledgePage = lazy(() => import('@/features/knowledge/KnowledgePage'))
const KnowledgeDetailPage = lazy(() => import('@/features/knowledge/KnowledgeDetailPage'))
const MessagesPage = lazy(() => import('@/features/messages/MessagesPage'))
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage'))
const NotFoundPage = lazy(() => import('@/features/NotFoundPage'))

const AdminDashboardPage = lazy(() => import('@/features/admin/AdminDashboardPage'))
const AdminProductsPage = lazy(() => import('@/features/admin/AdminProductsPage'))
const AdminCategoriesPage = lazy(() => import('@/features/admin/AdminCategoriesPage'))
const AdminOrdersPage = lazy(() => import('@/features/admin/AdminOrdersPage'))
const AdminMembersPage = lazy(() => import('@/features/admin/AdminMembersPage'))
const AdminArticlesPage = lazy(() => import('@/features/admin/AdminArticlesPage'))
const AdminInquiriesPage = lazy(() => import('@/features/admin/AdminInquiriesPage'))
const AdminDiscountsPage = lazy(() => import('@/features/admin/AdminDiscountsPage'))
const AdminMessagesPage = lazy(() => import('@/features/admin/AdminMessagesPage'))
const AdminSettingsPage = lazy(() => import('@/features/admin/AdminSettingsPage'))

/** 路由元素統一包上 Suspense，支援 lazy code splitting */
function withSuspense(element: ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    element: <StoreLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'products', element: withSuspense(<ProductListPage />) },
      { path: 'products/:slug', element: withSuspense(<ProductDetailPage />) },
      { path: 'search', element: withSuspense(<SearchPage />) },
      { path: 'checkout', element: withSuspense(<CheckoutPage />) },
      { path: 'orders', element: withSuspense(<OrdersPage />) },
      { path: 'profile', element: withSuspense(<ProfilePage />) },
      { path: 'messages', element: withSuspense(<MessagesPage />) },
      { path: 'knowledge', element: withSuspense(<KnowledgePage />) },
      { path: 'knowledge/:slug', element: withSuspense(<KnowledgeDetailPage />) },
      { path: 'login', element: withSuspense(<LoginPage />) },
      { path: 'signup', element: withSuspense(<SignupPage />) },
      { path: 'auth/callback', element: withSuspense(<AuthCallbackPage />) },
    ],
  },
  {
    path: 'admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: withSuspense(<AdminDashboardPage />) },
      { path: 'dashboard', element: withSuspense(<AdminDashboardPage />) },
      { path: 'products', element: withSuspense(<AdminProductsPage />) },
      { path: 'categories', element: withSuspense(<AdminCategoriesPage />) },
      { path: 'orders', element: withSuspense(<AdminOrdersPage />) },
      { path: 'members', element: withSuspense(<AdminMembersPage />) },
      { path: 'articles', element: withSuspense(<AdminArticlesPage />) },
      { path: 'inquiries', element: withSuspense(<AdminInquiriesPage />) },
      { path: 'discounts', element: withSuspense(<AdminDiscountsPage />) },
      { path: 'messages', element: withSuspense(<AdminMessagesPage />) },
      { path: 'settings', element: withSuspense(<AdminSettingsPage />) },
    ],
  },
  {
    path: '*',
    element: withSuspense(<NotFoundPage />),
  },
])
