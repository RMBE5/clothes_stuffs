import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/useToast'
import { apiPost } from '@/lib/api'
import { toErrorMessage } from '@/lib/utils'
import type { InquiryPayload } from '@/types'

export function InquiryForm() {
  const { toast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    const payload: InquiryPayload = {
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      message: form.message,
    }

    try {
      await apiPost('/inquiries', payload)
      toast('詢價已送出', { description: '我們會於營業時間內與您聯絡。', variant: 'success' })
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch (caught) {
      toast('送出失敗', { description: toErrorMessage(caught), variant: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card flex flex-col gap-4">
      <h2 className="text-base font-medium text-text-primary">商品詢價</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="inquiry-name">姓名</Label>
          <Input id="inquiry-name" required value={form.name} onChange={update('name')} placeholder="王小明" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="inquiry-phone">電話</Label>
          <Input
            id="inquiry-phone"
            value={form.phone}
            onChange={update('phone')}
            placeholder="0912345678"
          />
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="inquiry-email">電子郵件</Label>
          <Input
            id="inquiry-email"
            type="email"
            required
            value={form.email}
            onChange={update('email')}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="inquiry-message">詢價內容</Label>
        <Textarea
          id="inquiry-message"
          required
          value={form.message}
          onChange={update('message')}
          placeholder="想詢問的商品、尺寸與數量…"
        />
      </div>

      <Button type="submit" variant="gold" disabled={isSubmitting}>
        <Send className="size-4" />
        {isSubmitting ? '送出中…' : '送出詢價'}
      </Button>
    </form>
  )
}
