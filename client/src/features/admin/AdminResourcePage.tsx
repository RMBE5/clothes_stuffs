import { useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useFetch } from '@/hooks/useFetch'
import type { Paginated } from '@/types'

export interface AdminColumn<T> {
  header: string
  render: (item: T) => ReactNode
  className?: string
}

export interface AdminResourceConfig<T> {
  endpoint: string
  title: string
  description?: string
  rowKey: (item: T) => string
  columns: AdminColumn<T>[]
  emptyTitle?: string
  emptyDescription?: string
}

interface AdminResourcePageProps<T> {
  config: AdminResourceConfig<T>
}

/**
 * 後台通用列表頁 — 統一分頁、載入態與空狀態，
 * 避免 10 個模組重複實作同一套表格邏輯。
 */
export function AdminResourcePage<T>({ config }: AdminResourcePageProps<T>) {
  const [page, setPage] = useState(1)
  const { data, error, isLoading } = useFetch<Paginated<T>>(config.endpoint, {
    page,
    limit: 20,
  })

  const items = data?.items ?? []
  const totalPages = data?.totalPages ?? 1

  return (
    <div>
      <p className="section-eyebrow">Admin</p>
      <h1 className="section-title mt-2">{config.title}</h1>
      {config.description ? <p className="section-subtitle mt-2">{config.description}</p> : null}

      <div className="mt-8">
        {isLoading ? (
          <p className="text-xs text-text-muted">載入中…</p>
        ) : error ? (
          <EmptyState title="載入失敗" description={error} />
        ) : items.length === 0 ? (
          <EmptyState
            title={config.emptyTitle ?? '尚無資料'}
            description={config.emptyDescription ?? '目前沒有符合的紀錄。'}
          />
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  {config.columns.map((column) => (
                    <TableHead key={column.header} className={column.className}>
                      {column.header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={config.rowKey(item)}>
                    {config.columns.map((column) => (
                      <TableCell key={column.header} className={column.className}>
                        {column.render(item)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="mt-4 flex items-center justify-between text-xs text-text-muted">
              <span>
                共 {data?.total ?? items.length} 筆，第 {page} / {totalPages} 頁
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                >
                  <ChevronLeft className="size-4" />
                  上一頁
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                >
                  下一頁
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
