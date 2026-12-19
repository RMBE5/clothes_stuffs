import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/hooks/useToast'
import { OAUTH_PROVIDERS } from '@/constants'
import { toErrorMessage } from '@/lib/utils'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, startOAuth } = useAuth()
  const { toast } = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as { from?: string } | null)?.from ?? '/'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      await login(email, password)
      toast('登入成功', { variant: 'success' })
      navigate(from, { replace: true })
    } catch (caught) {
      const message = toErrorMessage(caught, '登入失敗')
      setError(message)
      toast('登入失敗', { description: message, variant: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container-page flex justify-center py-16">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <p className="section-eyebrow">Welcome Back</p>
          <h1 className="section-title mt-2">登入</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">電子郵件</Label>
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">密碼</Label>
            <Input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error ? <p className="text-xs text-danger">{error}</p> : null}

          <Button type="submit" variant="gold" className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? '登入中…' : '登入'}
          </Button>
        </form>

        <div className="mt-6">
          <div className="flex items-center gap-3">
            <div className="gold-divider flex-1" />
            <span className="text-xs text-text-muted">或以其他方式登入</span>
            <div className="gold-divider flex-1" />
          </div>

          <div className="mt-4 flex gap-2">
            {OAUTH_PROVIDERS.map((provider) => (
              <Button
                key={provider.id}
                variant="outlineGold"
                size="sm"
                className="flex-1"
                onClick={() => startOAuth(provider.id)}
              >
                {provider.label}
              </Button>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-text-secondary">
          還沒有帳號？
          <Link to="/signup" className="ml-1 text-gold hover:underline">
            立即註冊
          </Link>
        </p>
      </div>
    </div>
  )
}
