import { useEffect, useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/useToast'
import { apiPut } from '@/lib/api'
import { useFetch } from '@/hooks/useFetch'
import { toErrorMessage } from '@/lib/utils'
import type { SiteSettings } from '@/types'

export default function AdminSettingsPage() {
  const { toast } = useToast()
  const { data, error, isLoading, reload } = useFetch<SiteSettings>('/admin/settings')

  const [form, setForm] = useState({
    siteName: '',
    heroTitle: '',
    heroSubtitle: '',
    announcement: '',
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!data) return
    setForm({
      siteName: data.siteName ?? '',
      heroTitle: data.heroTitle ?? '',
      heroSubtitle: data.heroSubtitle ?? '',
      announcement: data.announcement ?? '',
    })
  }, [data])

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)

    try {
      await apiPut('/admin/settings', form)
      toast('設定已儲存', { variant: 'success' })
      reload()
    } catch (caught) {
      toast('儲存失敗', { description: toErrorMessage(caught), variant: 'error' })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div>
      <p className="section-eyebrow">Admin</p>
      <h1 className="section-title mt-2">站點設定</h1>
      <p className="section-subtitle mt-2">前台顯示的品牌文案與公告。</p>

      {error ? <p className="mt-6 text-sm text-danger">{error}</p> : null}

      <form onSubmit={handleSubmit} className="mt-8 max-w-2xl">
        <div className="card flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="siteName">站點名稱</Label>
            <Input
              id="siteName"
              value={form.siteName}
              onChange={update('siteName')}
              placeholder="CLOTHES"
              disabled={isLoading}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="heroTitle">首頁主標</Label>
            <Input
              id="heroTitle"
              value={form.heroTitle}
              onChange={update('heroTitle')}
              placeholder="精選材質，極簡剪裁"
              disabled={isLoading}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="heroSubtitle">首頁副標</Label>
            <Textarea
              id="heroSubtitle"
              value={form.heroSubtitle}
              onChange={update('heroSubtitle')}
              disabled={isLoading}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="announcement">公告</Label>
            <Textarea
              id="announcement"
              value={form.announcement}
              onChange={update('announcement')}
              placeholder="例如：滿 NT$3,000 免運費"
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="gold" disabled={isSaving || isLoading}>
              {isSaving ? '儲存中…' : '儲存設定'}
            </Button>
            <Button type="button" variant="ghost" onClick={reload}>
              重新載入
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
