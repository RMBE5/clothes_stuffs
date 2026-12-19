import { useCallback, useEffect, useState } from 'react'

import { apiGet } from '@/lib/api'
import { toErrorMessage } from '@/lib/utils'

export interface UseFetchResult<T> {
  data: T | null
  error: string | null
  isLoading: boolean
  reload: () => void
}

/**
 * 單一資源載入。
 * url 傳入 null 表示停用（例如尚未取得必要參數）。
 */
export function useFetch<T>(
  url: string | null,
  params?: Record<string, unknown>,
): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const paramsKey = JSON.stringify(params ?? {})

  const run = useCallback(async () => {
    if (!url) {
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const result = await apiGet<T>(url, { params: JSON.parse(paramsKey) as Record<string, unknown> })
      setData(result)
    } catch (caught) {
      setData(null)
      setError(toErrorMessage(caught, '資料載入失敗'))
    } finally {
      setIsLoading(false)
    }
  }, [url, paramsKey])

  useEffect(() => {
    void run()
  }, [run])

  return { data, error, isLoading, reload: run }
}
