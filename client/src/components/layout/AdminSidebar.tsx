import { NavLink } from 'react-router-dom'
import {
  FileText,
  Gauge,
  HelpCircle,
  LayoutGrid,
  MessageSquare,
  Percent,
  Settings,
  ShoppingBag,
  Tag,
  Users,
} from 'lucide-react'

import { cn } from '@/lib/utils'

export const ADMIN_NAV_ITEMS = [
  { to: '/admin/dashboard', label: '儀表板', icon: Gauge },
  { to: '/admin/products', label: '商品管理', icon: ShoppingBag },
  { to: '/admin/categories', label: '分類管理', icon: LayoutGrid },
  { to: '/admin/orders', label: '訂單管理', icon: FileText },
  { to: '/admin/members', label: '會員管理', icon: Users },
  { to: '/admin/articles', label: '文章管理', icon: Tag },
  { to: '/admin/inquiries', label: '詢價管理', icon: HelpCircle },
  { to: '/admin/discounts', label: '折扣碼', icon: Percent },
  { to: '/admin/messages', label: '客服管理', icon: MessageSquare },
  { to: '/admin/settings', label: '站點設定', icon: Settings },
] as const

export function AdminSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-white/10 bg-bg-surface lg:block">
      <nav className="flex flex-col gap-1 p-4">
        <p className="px-3 pb-2 text-[0.6875rem] tracking-widest text-text-muted uppercase">
          後台管理
        </p>
        {ADMIN_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-gold/10 text-gold'
                  : 'text-text-secondary hover:bg-white/5 hover:text-text-primary',
              )
            }
          >
            <item.icon className="size-4 shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
