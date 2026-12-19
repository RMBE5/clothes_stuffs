import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { formatDate } from '@/lib/utils'

export default function ProfilePage() {
  const { user, isAuthenticated, logout } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-32 text-center">
        <p className="text-sm text-text-secondary">登入後即可查看個人資料。</p>
        <Button variant="gold" size="sm" asChild>
          <Link to="/login">前往登入</Link>
        </Button>
      </div>
    )
  }

  const rows: Array<{ label: string; value: string }> = [
    { label: '電子郵件', value: user?.email ?? '—' },
    { label: '姓名', value: user?.name ?? '未設定' },
    { label: '登入方式', value: user?.provider ?? '電子郵件' },
    { label: '會員角色', value: user?.role === 'admin' ? '管理員' : '一般會員' },
    { label: '加入時間', value: formatDate(user?.createdAt) },
  ]

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Profile</p>
      <h1 className="section-title mt-2">個人資料</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="card">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full bg-gold/15 text-lg font-semibold text-gold">
              {(user?.name ?? user?.email ?? '?').slice(0, 1).toUpperCase()}
            </span>
            <div>
              <p className="text-base font-medium text-text-primary">{user?.name ?? '未設定姓名'}</p>
              <p className="text-xs text-text-muted">{user?.email}</p>
            </div>
            <Badge variant={user?.role === 'admin' ? 'gold' : 'default'} className="ml-auto">
              {user?.role === 'admin' ? '管理員' : '會員'}
            </Badge>
          </div>

          <dl className="mt-6 divide-y divide-white/10">
            {rows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                <dt className="text-text-muted">{row.label}</dt>
                <dd className="text-text-primary">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="flex flex-col gap-3">
          <Button variant="outlineGold" asChild>
            <Link to="/orders">我的訂單</Link>
          </Button>
          <Button variant="outlineGold" asChild>
            <Link to="/messages">客服訊息</Link>
          </Button>
          {user?.role === 'admin' ? (
            <Button variant="outlineGold" asChild>
              <Link to="/admin/dashboard">後台管理</Link>
            </Button>
          ) : null}
          <Button variant="ghost" className="text-text-muted" onClick={() => void logout()}>
            登出
          </Button>
        </aside>
      </div>
    </div>
  )
}
