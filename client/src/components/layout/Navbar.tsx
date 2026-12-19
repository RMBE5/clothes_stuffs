import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, Search, ShoppingCart, User, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/', label: '首頁' },
  { to: '/products', label: '商品' },
  { to: '/knowledge', label: '知識庫' },
]

export function Navbar() {
  const navigate = useNavigate()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const { count, openCart } = useCart()
  const [keyword, setKeyword] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = keyword.trim()
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search')
    setIsMenuOpen(false)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-bg-base/85 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="font-serif text-lg font-semibold tracking-[0.3em] text-text-primary">
            CLOTHES
          </span>
          <span className="h-4 w-px bg-gold/60" />
          <span className="hidden text-[0.6875rem] tracking-widest text-text-muted sm:inline">
            TAIWAN
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'text-sm transition-colors hover:text-gold',
                  isActive ? 'text-gold' : 'text-text-secondary',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="ml-auto hidden max-w-xs flex-1 lg:block">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="搜尋商品…"
              aria-label="搜尋商品"
              className="h-9 w-full rounded-md border border-white/15 bg-bg-surface pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/60 focus:ring-2 focus:ring-gold/20 focus:outline-none"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-text-secondary hover:text-gold"
            onClick={openCart}
            aria-label={`購物車，共 ${count} 件`}
          >
            <ShoppingCart className="size-5" />
            {count > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-gold text-[0.625rem] font-semibold text-black">
                {count > 99 ? '99+' : count}
              </span>
            ) : null}
          </Button>

          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="帳號選單">
                  <User className="size-5 text-text-secondary" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user?.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/orders">我的訂單</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile">個人資料</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/messages">客服訊息</Link>
                </DropdownMenuItem>
                {isAdmin ? (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/admin/dashboard">
                        <LayoutDashboard className="size-4" />
                        後台管理
                      </Link>
                    </DropdownMenuItem>
                  </>
                ) : null}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => void handleLogout()}>
                  <LogOut className="size-4" />
                  登出
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">登入</Link>
              </Button>
              <Button variant="gold" size="sm" asChild>
                <Link to="/signup">註冊</Link>
              </Button>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="開啟選單"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="border-t border-white/10 md:hidden">
          <div className="container-page flex flex-col gap-3 py-4">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="search"
                  value={keyword}
                  onChange={(event) => setKeyword(event.target.value)}
                  placeholder="搜尋商品…"
                  aria-label="搜尋商品"
                  className="h-10 w-full rounded-md border border-white/15 bg-bg-surface pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-gold/60 focus:outline-none"
                />
              </div>
            </form>

            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm text-text-secondary hover:text-gold"
              >
                {link.label}
              </NavLink>
            ))}

            {!isAuthenticated ? (
              <div className="flex gap-2 pt-1">
                <Button variant="outlineGold" size="sm" asChild>
                  <Link to="/login">登入</Link>
                </Button>
                <Button variant="gold" size="sm" asChild>
                  <Link to="/signup">註冊</Link>
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  )
}
