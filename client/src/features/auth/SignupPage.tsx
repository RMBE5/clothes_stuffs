import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/hooks/useToast'
import { toErrorMessage } from '@/lib/utils'

export default function SignupPage() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const { toast } = useToast()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (form.password !== form.confirm) {
      setError('兩次輸入的密碼不一致')
      return
    }

    setError(null)
    setIsSubmitting(true)

    try {
      await signup({ email: form.email, password: form.password, name: form.name || undefined })
      toast('註冊成功', { variant: 'success' })
      navigate('/', { replace: true })
    } catch (caught) {
      const message = toErrorMessage(caught, '註冊失敗')
      setError(message)
      toast('註冊失敗', { description: message, variant: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container-page flex justify-center py-16">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <p className="section-eyebrow">Join Us</p>
          <h1 className="section-title mt-2">建立帳號</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">姓名</Label>
            <Input id="name" value={form.name} onChange={update('name')} placeholder="王小明" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">電子郵件</Label>
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">密碼</Label>
            <Input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              minLength={8}
              value={form.password}
              onChange={update('password')}
              placeholder="至少 8 碼"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="confirm">確認密碼</Label>
            <Input
              id="confirm"
              type="password"
              required
              autoComplete="new-password"
              minLength={8}
              value={form.confirm}
              onChange={update('confirm')}
              placeholder="再次輸入密碼"
            />
          </div>

          {error ? <p className="text-xs text-danger">{error}</p> : null}

          <Button type="submit" variant="gold" className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? '建立中…' : '建立帳號'}
          </Button>
        </form>

        <p className="mt-8 text-center text-xs text-text-secondary">
          已經有帳號？
          <Link to="/login" className="ml-1 text-gold hover:underline">
            前往登入
          </Link>
        </p>
      </div>
    </div>
  )
}
