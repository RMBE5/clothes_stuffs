import { useEffect, useRef } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

import { RouteFallback } from '@/components/shared/RouteFallback'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { setAccessToken } from '@/lib/api'

/**
 * OAuth callback — 由後端完成 code exchange 後導回前端，
 * 以 query string 帶回 access token（`?token=`）或錯誤（`?error=`）。
 */
export default function AuthCallbackPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { refreshUser } = useAuth()
  const handled = useRef(false)

  useEffect(() => {
    if (handled.current) return
    handled.current = true

    const token = searchParams.get('token')
    const error = searchParams.get('error')

    if (error) {
      navigate('/login?error=' + encodeURIComponent(error), { replace: true })
      return
    }

    if (!token) {
      navigate('/login', { replace: true })
      return
    }

    setAccessToken(token)

    void refreshUser()
      .then(() => navigate('/', { replace: true }))
      .catch(() => navigate('/login', { replace: true }))
  }, [searchParams, navigate, refreshUser])

  return (
    <div className="container-page">
      <RouteFallback />
      <p className="mt-4 text-center text-xs text-text-muted">
        正在完成登入… 若長時間無反應，請
        <Link to="/login" className="ml-1 text-gold hover:underline">
          返回登入頁
        </Link>
      </p>
      <div className="mt-6 flex justify-center">
        <Button variant="ghost" size="sm" onClick={() => navigate('/login', { replace: true })}>
          取消
        </Button>
      </div>
    </div>
  )
}
