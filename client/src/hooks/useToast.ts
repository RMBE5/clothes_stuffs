import { useToastContext } from '@/context/ToastContext'

/** 取得全域通知方法 */
export function useToast() {
  const { toast } = useToastContext()
  return { toast }
}
