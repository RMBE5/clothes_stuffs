import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, Tag } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/hooks/useToast'
import { apiPost } from '@/lib/api'
import { formatPrice, num } from '@/lib/utils'
import type { DiscountValidation, ShippingMethod } from '@/types'

interface CreateOrderResponse {
  orderId: string
  checkoutUrl?: string | null
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, clearCart } = useCart()
  const { toast } = useToast()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    shippingMethod: 'black_cat' as ShippingMethod,
    note: '',
  })
  const [discountCode, setDiscountCode] = useState('')
  const [discount, setDiscount] = useState<DiscountValidation | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const shippingFee = form.shippingMethod === 'pickup' ? 0 : 150
  const discountAmount = discount?.valid ? num(discount.discountAmount) : 0
  const total = Math.max(0, subtotal + shippingFee - discountAmount)

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const handleValidateDiscount = async () => {
    const code = discountCode.trim()
    if (!code) return

    try {
      const result = await apiPost<DiscountValidation>('/discounts/validate', {
        code,
        amount: subtotal,
      })
      setDiscount(result)
      toast(result.valid ? '折扣碼已套用' : '折扣碼無效', {
        description: result.message,
        variant: result.valid ? 'success' : 'error',
      })
    } catch (caught) {
      setDiscount(null)
      toast('折扣碼驗證失敗', {
        description: caught instanceof Error ? caught.message : undefined,
        variant: 'error',
      })
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const result = await apiPost<CreateOrderResponse>('/orders', {
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
        shipping: {
          name: form.name,
          phone: form.phone,
          address: form.address,
          shippingMethod: form.shippingMethod,
          note: form.note,
        },
        discountCode: discount?.valid ? discount.code : undefined,
      })

      await clearCart()

      if (result.checkoutUrl) {
        window.location.href = result.checkoutUrl
        return
      }

      toast('訂單已建立', { description: `訂單編號 ${result.orderId}`, variant: 'success' })
      navigate(`/orders`)
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : '訂單建立失敗'
      setError(message)
      toast('訂單建立失敗', { description: message, variant: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-32 text-center">
        <p className="text-sm text-text-secondary">購物車是空的，無法結帳。</p>
        <Button variant="gold" size="sm" asChild>
          <Link to="/products">前往選購</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Checkout</p>
      <h1 className="section-title mt-2">結帳</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <section className="card">
            <h2 className="text-base font-medium text-text-primary">收件資訊</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">收件人</Label>
                <Input id="name" required value={form.name} onChange={update('name')} placeholder="王小明" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">聯絡電話</Label>
                <Input id="phone" required value={form.phone} onChange={update('phone')} placeholder="0912345678" />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label htmlFor="address">地址</Label>
                <Input
                  id="address"
                  required
                  value={form.address}
                  onChange={update('address')}
                  placeholder="台北市信義區信義路 1 號"
                />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label htmlFor="note">備註</Label>
                <Textarea
                  id="note"
                  value={form.note}
                  onChange={update('note')}
                  placeholder="例如：請放管理室"
                />
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-base font-medium text-text-primary">物流方式</h2>
            <div className="mt-4 flex flex-col gap-3">
              {(
                [
                  { value: 'black_cat', label: '黑貓宅配', fee: 150 },
                  { value: 'hsinchu', label: '新竹物流', fee: 150 },
                  { value: 'pickup', label: '門市自取', fee: 0 },
                ] as const
              ).map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-white/10 px-4 py-3 text-sm transition-colors hover:border-gold/40 has-checked:border-gold/60"
                >
                  <input
                    type="radio"
                    name="shippingMethod"
                    value={option.value}
                    checked={form.shippingMethod === option.value}
                    onChange={update('shippingMethod')}
                    className="accent-gold"
                  />
                  <span className="text-text-primary">{option.label}</span>
                  <span className="ml-auto text-xs text-text-muted">
                    {option.fee === 0 ? '免費' : formatPrice(option.fee)}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 className="text-base font-medium text-text-primary">折扣碼</h2>
            <div className="mt-4 flex gap-2">
              <Input
                value={discountCode}
                onChange={(event) => {
                  setDiscountCode(event.target.value)
                  setDiscount(null)
                }}
                placeholder="輸入折扣碼"
                aria-label="折扣碼"
              />
              <Button type="button" variant="outlineGold" onClick={() => void handleValidateDiscount()}>
                <Tag className="size-4" />
                套用
              </Button>
            </div>
            {discount ? (
              <p
                className={`mt-2 text-xs ${discount.valid ? 'text-success' : 'text-danger'}`}
              >
                {discount.valid ? `已折抵 ${formatPrice(num(discount.discountAmount))}` : discount.message}
              </p>
            ) : null}
          </section>

          {error ? (
            <p className="flex items-start gap-2 text-sm text-danger">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              {error}
            </p>
          ) : null}
        </form>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="card">
            <h2 className="text-base font-medium text-text-primary">訂單摘要</h2>

            <ul className="mt-4 flex flex-col divide-y divide-white/10">
              {items.map((item) => (
                <li key={item.productId} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="line-clamp-2 text-text-secondary">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 text-text-primary">
                    {formatPrice(num(item.product.price) * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4 text-sm">
              <div className="flex justify-between text-text-secondary">
                <span>小計</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>運費</span>
                <span>{shippingFee === 0 ? '免運費' : formatPrice(shippingFee)}</span>
              </div>
              {discountAmount > 0 ? (
                <div className="flex justify-between text-success">
                  <span>折扣</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              ) : null}
              <div className="mt-1 flex justify-between text-base font-semibold text-gold">
                <span>應付金額</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Button type="submit" variant="gold" size="lg" className="mt-5 w-full" disabled={isSubmitting}>
              {isSubmitting ? '建立訂單中…' : '前往付款'}
            </Button>
            <p className="mt-3 text-center text-[0.6875rem] text-text-muted">
              訂單成立後將前往 Stripe 安全付款頁
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
