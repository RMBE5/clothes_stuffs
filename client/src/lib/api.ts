import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios'

import type { ApiFailure, ApiResponse, ApiSuccess } from '@/types'

/**
 * API Base URL
 * 開發環境預設使用相對路徑 `/api/v1`，由 Vite proxy 轉發至 http://localhost:4000，
 * 避免瀏覽器跨網域限制；正式環境以 VITE_API_BASE_URL 指定完整網址。
 */
export const apiBaseURL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

export const api: AxiosInstance = axios.create({
  baseURL: apiBaseURL,
  withCredentials: true,
  timeout: 20_000,
  headers: { 'Content-Type': 'application/json' },
})

/* -------------------------------------------------------------------------- */
/* Access Token 管理（記憶體保存，不落地 localStorage）                          */
/* -------------------------------------------------------------------------- */

let accessToken: string | null = null

export function setAccessToken(token: string | null): void {
  accessToken = token
}

export function getAccessToken(): string | null {
  return accessToken
}

/* -------------------------------------------------------------------------- */
/* 錯誤正規化                                                                  */
/* -------------------------------------------------------------------------- */

export class ApiError extends Error {
  readonly code: string
  readonly status: number
  readonly details?: unknown

  constructor(message: string, code = 'UNKNOWN_ERROR', status = 500, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.details = details
  }
}

function normalizeError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiFailure>
    const status = axiosError.response?.status ?? 0
    const payload = axiosError.response?.data

    if (payload && typeof payload === 'object' && 'error' in payload && payload.error) {
      return new ApiError(payload.error.message, payload.error.code, status, payload.error.details)
    }

    if (axiosError.code === 'ECONNABORTED') {
      return new ApiError('請求逾時，請稍後再試', 'TIMEOUT', status)
    }

    if (!axiosError.response) {
      return new ApiError('無法連線至伺服器，請確認後端服務是否啟動', 'NETWORK_ERROR', status)
    }

    return new ApiError(axiosError.message, 'REQUEST_FAILED', status)
  }

  if (error instanceof Error) {
    return new ApiError(error.message, 'UNEXPECTED_ERROR')
  }

  return new ApiError('發生未知錯誤', 'UNKNOWN_ERROR')
}

/* -------------------------------------------------------------------------- */
/* Interceptors                                                                */
/* -------------------------------------------------------------------------- */

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`)
  }
  return config
})

/** 單例 refresh promise — 避免併發 401 時重複刷新 */
let refreshPromise: Promise<string> | null = null

function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    const pending = axios
      .post<ApiSuccess<{ accessToken: string }>>(
        '/auth/refresh',
        {},
        { baseURL: apiBaseURL, withCredentials: true },
      )
      .then((response) => {
        const token = response.data.data.accessToken
        setAccessToken(token)
        return token
      })
      .finally(() => {
        refreshPromise = null
      })

    refreshPromise = pending
    return pending
  }

  return refreshPromise
}

interface RetriableConfig extends InternalAxiosRequestConfig {
  _retried?: boolean
}

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    const axiosError = error as AxiosError
    const original = axiosError.config as RetriableConfig | undefined
    const status = axiosError.response?.status
    const url = original?.url ?? ''

    // 登入 / 刷新端點本身失敗時不進入刷新流程
    const isAuthEndpoint = url.includes('/auth/refresh') || url.includes('/auth/login')

    if (status !== 401 || !original || original._retried || isAuthEndpoint) {
      throw normalizeError(error)
    }

    original._retried = true

    try {
      const token = await refreshAccessToken()
      original.headers.set('Authorization', `Bearer ${token}`)
      return await api(original)
    } catch {
      setAccessToken(null)
      throw normalizeError(error)
    }
  },
)

/* -------------------------------------------------------------------------- */
/* 請求 helper（自動解開 { success, data } 包裝）                               */
/* -------------------------------------------------------------------------- */

function unwrap<T>(response: { data: ApiResponse<T>; status: number }): T {
  const payload = response.data

  if (payload && typeof payload === 'object' && 'success' in payload && payload.success === false) {
    throw new ApiError(payload.error.message, payload.error.code, response.status, payload.error.details)
  }

  return (payload as ApiSuccess<T>).data
}

export async function apiGet<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
  return unwrap<T>(await api.get<ApiResponse<T>>(url, config))
}

export async function apiPost<T>(
  url: string,
  body?: unknown,
  config?: AxiosRequestConfig,
): Promise<T> {
  return unwrap<T>(await api.post<ApiResponse<T>>(url, body, config))
}

export async function apiPut<T>(
  url: string,
  body?: unknown,
  config?: AxiosRequestConfig,
): Promise<T> {
  return unwrap<T>(await api.put<ApiResponse<T>>(url, body, config))
}

export async function apiDelete<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<T> {
  return unwrap<T>(await api.delete<ApiResponse<T>>(url, config))
}

/** OAuth 授權導向（後端產生授權網址並導回前端） */
export function oauthUrl(provider: string, redirectTo = window.location.origin): string {
  const base = apiBaseURL.startsWith('http') ? apiBaseURL : `${window.location.origin}${apiBaseURL}`
  const query = new URLSearchParams({ redirect_to: redirectTo })
  return `${base}/auth/oauth/${provider}?${query.toString()}`
}
