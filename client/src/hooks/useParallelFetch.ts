import { useCallback, useEffect, useRef, useState } from 'react'

import { toErrorMessage } from '@/lib/utils'

export interface ParallelFetchState<T> {
  data: T | null
  error: string | null
  isLoading: boolean
  reload: () => void
}

/**
 * 並行發出多個獨立請求（對應 frontend.md「讀取聚合 BFF 模式」）。
 * loaders 以 ref 持有，避免每次 render 產生新陣列導致無限請求。
 */
export function useParallelFetch<T extends readonly unknown[]>(
  loaders: readonly (() => Promise<unknown>)[],
  deps: readonly unknown[] = [],
): ParallelFetchState<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [nonce, setNonce] = useState(0)

  const loadersRef = useRef(loaders)
  loadersRef.current = loaders

  const run = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const results = await Promise.all(loadersRef.current.map((loader) => loader()))
      setData(results as unknown as T)
    } catch (caught) {
      setData(null)
      setError(toErrorMessage(caught, '資料載入失敗'))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce, run])

  const reload = useCallback(() => setNonce((prev) => prev + 1), [])

  return { data, error, isLoading, reload }
}
