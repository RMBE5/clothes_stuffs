import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { useSearchParams } from 'react-router-dom'

export interface FilterState {
  keyword: string
  category: string
  minPrice: number
  maxPrice: number
  sort: string
}

interface FilterContextValue extends FilterState {
  setKeyword: (value: string) => void
  setCategory: (value: string) => void
  setPriceRange: (min: number, max: number) => void
  setSort: (value: string) => void
  reset: () => void
  queryString: string
}

const FilterContext = createContext<FilterContextValue | null>(null)

const DEFAULTS: FilterState = {
  keyword: '',
  category: '',
  minPrice: 0,
  maxPrice: 0,
  sort: 'newest',
}

export function FilterProvider({ children }: { children: ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const value = useMemo<FilterState>(() => {
    const min = Number(searchParams.get('minPrice') ?? 0)
    const max = Number(searchParams.get('maxPrice') ?? 0)

    return {
      keyword: searchParams.get('q') ?? DEFAULTS.keyword,
      category: searchParams.get('category') ?? DEFAULTS.category,
      minPrice: Number.isFinite(min) ? min : DEFAULTS.minPrice,
      maxPrice: Number.isFinite(max) ? max : DEFAULTS.maxPrice,
      sort: searchParams.get('sort') ?? DEFAULTS.sort,
    }
  }, [searchParams])

  const patch = useCallback(
    (next: Partial<FilterState>) => {
      const params = new URLSearchParams(searchParams)

      for (const [key, raw] of Object.entries(next)) {
        const value = raw as string | number
        if (value === '' || value === undefined || value === null) {
          params.delete(key)
        } else {
          params.set(key, String(value))
        }
      }

      setSearchParams(params, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  const setKeyword = useCallback((keyword: string) => patch({ keyword }), [patch])
  const setCategory = useCallback((category: string) => patch({ category }), [patch])
  const setSort = useCallback((sort: string) => patch({ sort }), [patch])

  const setPriceRange = useCallback(
    (minPrice: number, maxPrice: number) => patch({ minPrice, maxPrice }),
    [patch],
  )

  const reset = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }, [setSearchParams])

  const contextValue = useMemo<FilterContextValue>(
    () => ({
      ...value,
      setKeyword,
      setCategory,
      setPriceRange,
      setSort,
      reset,
      queryString: searchParams.toString(),
    }),
    [value, setKeyword, setCategory, setPriceRange, setSort, reset, searchParams],
  )

  return <FilterContext.Provider value={contextValue}>{children}</FilterContext.Provider>
}

export function useFilter(): FilterContextValue {
  const context = useContext(FilterContext)
  if (!context) {
    throw new Error('useFilter 必須在 FilterProvider 內使用')
  }
  return context
}
