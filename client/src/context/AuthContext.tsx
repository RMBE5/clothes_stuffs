import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import { ApiError, apiGet, apiPost, oauthUrl, setAccessToken } from '@/lib/api'
import type { User } from '@/types'

export interface SignupPayload {
  email: string
  password: string
  name?: string
}

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (payload: SignupPayload) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  startOAuth: (provider: string) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

interface LoginResponse {
  accessToken: string
  user: User
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const loadUser = useCallback(async () => {
    try {
      const me = await apiGet<User>('/auth/me')
      setUser(me)
    } catch {
      setUser(null)
    }
  }, [])

  /** 應用載入時嘗試以 refresh cookie 換取 session */
  useEffect(() => {
    let cancelled = false

    const bootstrap = async () => {
      try {
        await apiPost<{ accessToken: string }>('/auth/refresh', {})
        if (!cancelled) await loadUser()
      } catch {
        if (!cancelled) setUser(null)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void bootstrap()

    return () => {
      cancelled = true
    }
  }, [loadUser])

  const login = useCallback(async (email: string, password: string) => {
    try {
      const result = await apiPost<LoginResponse>('/auth/login', { email, password })
      setAccessToken(result.accessToken)
      setUser(result.user)
    } catch (error) {
      throw new ApiError(
        error instanceof ApiError ? error.message : '登入失敗，請確認帳號與密碼',
        error instanceof ApiError ? error.code : 'LOGIN_FAILED',
        401,
      )
    }
  }, [])

  const signup = useCallback(async (payload: SignupPayload) => {
    try {
      const result = await apiPost<LoginResponse>('/auth/register', payload)
      setAccessToken(result.accessToken)
      setUser(result.user)
    } catch (error) {
      throw new ApiError(
        error instanceof ApiError ? error.message : '註冊失敗',
        error instanceof ApiError ? error.code : 'SIGNUP_FAILED',
        400,
      )
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiPost('/auth/logout', {})
    } catch {
      // 即使後端撤銷失敗，前端仍需清除本地狀態
    }
    setAccessToken(null)
    setUser(null)
  }, [])

  const refreshUser = useCallback(async () => {
    await loadUser()
  }, [loadUser])

  const startOAuth = useCallback((provider: string) => {
    window.location.href = oauthUrl(provider)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isAdmin: user?.role === 'admin',
      isLoading,
      login,
      signup,
      logout,
      refreshUser,
      startOAuth,
    }),
    [user, isLoading, login, signup, logout, refreshUser, startOAuth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth 必須在 AuthProvider 內使用')
  }
  return context
}
