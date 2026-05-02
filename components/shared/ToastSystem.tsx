'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, AlertTriangle, Info, AlertCircle } from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { cn } from '@/lib/utils'

const iconMap = {
  success: Check,
  warning: AlertTriangle,
  info: Info,
  error: AlertCircle,
}

const styleMap = {
  success: 'border-l-forest bg-white',
  warning: 'border-l-gold bg-white',
  info: 'border-l-info bg-white',
  error: 'border-l-error bg-white',
}

export function ToastSystem() {
  const { toasts, removeToast } = useAppStore()

  return (
    <div className="fixed top-[100px] right-6 z-50 flex flex-col gap-3 max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={() => removeToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({
  toast,
  onRemove,
}: {
  toast: { id: string; type: 'success' | 'warning' | 'info' | 'error'; message: string; duration?: number }
  onRemove: () => void
}) {
  const Icon = iconMap[toast.type]

  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove()
    }, toast.duration || 4000)

    return () => clearTimeout(timer)
  }, [onRemove, toast.duration])

  return (
    <motion.div
      initial={{ opacity: 0, x: 50, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'relative flex items-start gap-3 p-4 rounded shadow-lg border border-border-light border-l-4',
        styleMap[toast.type]
      )}
    >
      <Icon
        className={cn(
          'w-5 h-5 flex-shrink-0',
          toast.type === 'success' && 'text-forest',
          toast.type === 'warning' && 'text-gold',
          toast.type === 'info' && 'text-info',
          toast.type === 'error' && 'text-error'
        )}
      />
      <p className="text-sm text-text-primary pr-6">{toast.message}</p>
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 text-text-muted hover:text-text-primary transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
