'use client'

import { motion } from 'framer-motion'
import { advertisers } from '@/lib/mockData'
import { formatCurrency, getRenewalStatusStyle, cn } from '@/lib/utils'

export function ActiveAdvertisers() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="bg-white border border-border-light rounded"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-border-light">
        <h3
          className="text-forest text-xl"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Spring 2025 — Active Campaigns
        </h3>
        <p className="text-sm text-text-muted mt-1">8 of 12 ad slots filled</p>
      </div>

      {/* Progress Bar */}
      <div className="px-5 py-4 border-b border-border-light">
        <div className="flex justify-between text-xs text-text-muted mb-2">
          <span>Issue Capacity</span>
          <span>67%</span>
        </div>
        <div className="h-2 bg-border-light rounded-full overflow-hidden">
          <div className="h-full bg-forest rounded-full" style={{ width: '67%' }} />
        </div>
        <p className="mt-2 text-xs text-text-muted">
          4 spots remaining · Closes Feb 14, 2025
        </p>
      </div>

      {/* Advertiser List */}
      <div className="divide-y divide-border-light">
        {advertisers.map((advertiser) => {
          const renewalStyle = getRenewalStatusStyle(advertiser.renewalStatus)

          return (
            <div
              key={advertiser.id}
              className="px-5 py-4 flex items-center justify-between hover:bg-warm-gray/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-forest rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-medium">
                    {advertiser.company
                      .split(' ')
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {advertiser.company}
                  </p>
                  <p className="text-xs text-text-muted">{advertiser.businessType}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="badge-base bg-warm-gray text-text-secondary">
                  {advertiser.package}
                </span>
                <span className="text-sm text-forest font-medium">
                  {formatCurrency(advertiser.value)}
                </span>
                <span
                  className={cn(
                    'badge-base',
                    renewalStyle.bg,
                    renewalStyle.text
                  )}
                >
                  {advertiser.renewalStatus === 'renewing' && 'Renewing ✓'}
                  {advertiser.renewalStatus === 'at_risk' && 'At Risk ⚠'}
                  {advertiser.renewalStatus === 'new' && 'New Advertiser'}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
