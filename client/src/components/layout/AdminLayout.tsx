import { Link, Outlet } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { AdminSidebar } from '@/components/layout/AdminSidebar'
import { RequireAuth } from '@/components/shared/RequireAuth'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'

function AdminShell() {
  const { user } = useAuth()

  return (
    <div className="flex min-h-screen bg-bg-base">
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center gap-4 border-b border-white/10 px-6">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/">
              <ArrowLeft className="size-4" />
              返回前台
            </Link>
          </Button>
          <span className="ml-auto text-xs text-text-muted">
            {user?.name ?? user?.email}
          </span>
        </header>

        <main className="flex-1 overflow-x-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function AdminLayout() {
  return (
    <RequireAuth adminOnly>
      <AdminShell />
    </RequireAuth>
  )
}
