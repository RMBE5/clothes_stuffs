import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'

import { RouteFallback } from '@/components/shared/RouteFallback'
import { useAuth } from '@/context/AuthContext'

interface RequireAuthProps {
  children: ReactNode
  adminOnly?: boolean
}

/**
 * 前端路由守衛 — 真正的授權由後端 requireRole 強制，
 * 此處僅避免使用者看到不該看到的畫面（UX 層）。
 */
export function RequireAuth({ children, adminOnly = false }: RequireAuthProps) {
  const { isAuthenticated, isAdmin, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return <RouteFallback />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
