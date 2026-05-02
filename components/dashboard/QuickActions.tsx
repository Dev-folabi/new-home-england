'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Send, Download, Zap, FileText, Loader2 } from 'lucide-react'
import { useAppStore } from '@/store/appStore'

const actions = [
  {
    id: 'renewal',
    icon: Send,
    label: 'Send Renewal Reminders',
    variant: 'primary' as const,
    toastMessage: 'Renewal sequence sent to 4 advertisers',
  },
  {
    id: 'export',
    icon: Download,
    label: 'Export Lead List',
    variant: 'secondary' as const,
    toastMessage: 'Lead list exported to CSV',
  },
  {
    id: 'automation',
    icon: Zap,
    label: 'View Automation Status',
    variant: 'ghost' as const,
    href: '/dashboard/automation',
  },
  {
    id: 'report',
    icon: FileText,
    label: 'Generate Revenue Report',
    variant: 'ghost' as const,
    toastMessage: 'Revenue report generated',
  },
]

export function QuickActions() {
  const { addToast } = useAppStore()
  const [loadingAction, setLoadingAction] = useState<string | null>(null)

  const handleAction = async (action: (typeof actions)[0]) => {
    if (action.href) return // Link handles navigation

    setLoadingAction(action.id)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setLoadingAction(null)

    if (action.toastMessage) {
      addToast({
        type: 'success',
        message: action.toastMessage,
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      className="bg-white border border-border-light rounded p-5"
    >
      <h3
        className="text-forest text-xl mb-4"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      >
        Quick Actions
      </h3>

      <div className="space-y-3">
        {actions.map((action) => {
          const isLoading = loadingAction === action.id
          const buttonClass =
            action.variant === 'primary'
              ? 'btn-primary w-full'
              : action.variant === 'secondary'
              ? 'btn-secondary w-full'
              : 'btn-ghost w-full text-left justify-start'

          if (action.href) {
            return (
              <Link
                key={action.id}
                href={action.href}
                className={`${buttonClass} flex items-center gap-2`}
              >
                <action.icon className="w-4 h-4" />
                {action.label}
              </Link>
            )
          }

          return (
            <button
              key={action.id}
              onClick={() => handleAction(action)}
              disabled={isLoading}
              className={`${buttonClass} flex items-center gap-2`}
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <action.icon className="w-4 h-4" />
              )}
              {isLoading ? 'Processing...' : action.label}
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
