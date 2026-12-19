import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Send } from 'lucide-react'

import { EmptyState } from '@/components/shared/EmptyState'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/hooks/useToast'
import { apiPost } from '@/lib/api'
import { formatDate } from '@/lib/utils'
import type { ChatMessage, Conversation } from '@/types'

export default function MessagesPage() {
  const { isAuthenticated } = useAuth()
  const { toast } = useToast()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) return

    let cancelled = false
    setIsLoading(true)

    void apiPost<Conversation[]>('/conversations')
      .then((result) => {
        if (cancelled) return
        setConversations(result ?? [])
        if (result?.[0]) setActiveId(result[0].id)
      })
      .catch(() => {
        if (!cancelled) setConversations([])
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  useEffect(() => {
    if (!activeId) return

    let cancelled = false

    void apiPost<ChatMessage[]>(`/conversations/${activeId}/messages`)
      .then((result) => {
        if (!cancelled) setMessages(result ?? [])
      })
      .catch(() => {
        if (!cancelled) setMessages([])
      })

    return () => {
      cancelled = true
    }
  }, [activeId])

  const handleSend = async () => {
    const content = draft.trim()
    if (!content || !activeId) return

    setDraft('')

    try {
      const created = await apiPost<ChatMessage>(`/conversations/${activeId}/messages`, { content })
      setMessages((prev) => [...prev, created])
    } catch (caught) {
      toast('訊息傳送失敗', {
        description: caught instanceof Error ? caught.message : undefined,
        variant: 'error',
      })
      setDraft(content)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-32 text-center">
        <p className="text-sm text-text-secondary">登入後即可與客服對話。</p>
        <Button variant="gold" size="sm" asChild>
          <Link to="/login">前往登入</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container-page py-12">
      <p className="section-eyebrow">Support</p>
      <h1 className="section-title mt-2">客服訊息</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="flex flex-col gap-2">
          {isLoading ? (
            <p className="text-xs text-text-muted">載入對話中…</p>
          ) : conversations.length === 0 ? (
            <p className="text-xs text-text-muted">尚無對話紀錄。</p>
          ) : (
            conversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setActiveId(conversation.id)}
                className={`rounded-md border px-4 py-3 text-left text-sm transition-colors ${
                  activeId === conversation.id
                    ? 'border-gold/50 bg-gold/10 text-gold'
                    : 'border-white/10 text-text-secondary hover:border-white/25'
                }`}
              >
                對話 {conversation.id.slice(0, 8)}
                <span className="mt-1 block text-xs text-text-muted">
                  {formatDate(conversation.lastMessageAt)}
                </span>
              </button>
            ))
          )}
        </aside>

        <section className="flex min-h-96 flex-col rounded-lg border bg-bg-card">
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
              <EmptyState title="尚未有任何訊息" description="開始對話，我們會盡快回覆。" className="border-0" />
            ) : (
              <ul className="flex flex-col gap-4">
                {messages.map((message) => (
                  <li
                    key={message.id}
                    className={`flex ${message.isFromStaff ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg px-4 py-2.5 text-sm ${
                        message.isFromStaff
                          ? 'bg-bg-surface text-text-secondary'
                          : 'bg-gold/15 text-text-primary'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      <span className="mt-1 block text-[0.6875rem] text-text-muted">
                        {formatDate(message.createdAt)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex gap-2 border-t border-white/10 p-4">
            <Textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="輸入訊息…"
              aria-label="訊息內容"
              className="min-h-16 flex-1"
              onKeyDown={(event) => {
                if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                  void handleSend()
                }
              }}
            />
            <Button variant="gold" onClick={() => void handleSend()} disabled={!draft.trim()}>
              <Send className="size-4" />
              送出
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
