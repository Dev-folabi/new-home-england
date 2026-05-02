'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/appStore'
import { formatRelativeTime, getStatusBadgeStyle, cn } from '@/lib/utils'

export function LeadsTable() {
  const { leads } = useAppStore()

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      new: 'NEW',
      contacted: 'CONTACTED',
      in_review: 'IN REVIEW',
      proposal_sent: 'PROPOSAL SENT',
      committed: 'COMMITTED',
      lost: 'LOST',
    }
    return labels[status] || status.toUpperCase()
  }

  const getActionButton = (status: string) => {
    switch (status) {
      case 'new':
        return { label: 'RESPOND', className: 'bg-forest text-white hover:bg-forest-light' }
      case 'contacted':
        return { label: 'FOLLOW UP', className: 'bg-forest text-white hover:bg-forest-light' }
      default:
        return { label: 'VIEW', className: 'bg-transparent border border-forest text-forest hover:bg-forest/5' }
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-white border border-border-light rounded"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-border-light flex justify-between items-center">
        <div>
          <h3
            className="text-forest text-xl"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            New Advertiser Leads
          </h3>
          <span className="inline-flex items-center gap-2 mt-1 bg-warning-light text-warning text-[10px] uppercase tracking-[0.06em] font-medium px-2 py-1 rounded-sm">
            Awaiting Response · {leads.filter((l) => l.status === 'new').length}
          </span>
        </div>
        <Link
          href="/dashboard/leads"
          className="text-forest text-sm hover:underline"
        >
          View all leads →
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-warm-gray text-left">
              <th className="px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium">
                Name
              </th>
              <th className="px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium">
                Business Type
              </th>
              <th className="px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium">
                Package Interest
              </th>
              <th className="px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium">
                Submitted
              </th>
              <th className="px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium">
                Status
              </th>
              <th className="px-5 py-3 text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.slice(0, 5).map((lead, index) => {
              const statusStyle = getStatusBadgeStyle(lead.status)
              const action = getActionButton(lead.status)
              const isNew = index === 0 && formatRelativeTime(lead.submittedAt) === 'Just now'

              return (
                <tr
                  key={lead.id}
                  className={cn(
                    'border-b border-border-light hover:bg-warm-gray transition-colors',
                    isNew && 'bg-forest-pale/50'
                  )}
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-text-primary">{lead.name}</p>
                    <p className="text-xs text-text-muted">{lead.company}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-text-secondary">
                    {lead.businessType}
                  </td>
                  <td className="px-5 py-4 text-sm text-text-secondary">
                    {lead.packageInterest}
                    {lead.packageValue && (
                      <span className="text-text-muted"> (${lead.packageValue.toLocaleString()})</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-sm text-text-muted">
                    {formatRelativeTime(lead.submittedAt)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={cn(
                        'badge-base',
                        statusStyle.bg,
                        statusStyle.text
                      )}
                    >
                      {getStatusLabel(lead.status)}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      className={cn(
                        'px-3 py-1.5 text-[10px] uppercase tracking-[0.06em] font-medium rounded-sm transition-colors',
                        action.className
                      )}
                    >
                      {action.label}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
