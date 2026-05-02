'use client'

import { motion } from 'framer-motion'
import { issues } from '@/lib/mockData'
import { getDaysUntilDate, cn } from '@/lib/utils'

export function DeadlinesList() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="bg-white border border-border-light rounded p-5"
    >
      <h3
        className="text-forest text-xl mb-4"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      >
        Closing Deadlines
      </h3>

      <div className="space-y-3">
        {issues.map((issue) => {
          const daysUntil = getDaysUntilDate(issue.closeDate)
          const isUrgent = daysUntil <= 30

          return (
            <div
              key={issue.id}
              className="flex items-center justify-between p-3 rounded border border-border-light"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'text-xl font-light px-2',
                    isUrgent ? 'text-warning' : 'text-forest'
                  )}
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {issue.closeDate.toUpperCase()}
                </span>
                <div>
                  <p className="text-sm text-text-primary">
                    {issue.season} {issue.year}
                  </p>
                  <p className="text-xs text-text-muted">
                    {issue.spotsRemaining} spots remaining
                  </p>
                </div>
              </div>

              {isUrgent && (
                <span className="badge-base bg-warning-light text-warning">
                  Closes in {daysUntil} days
                </span>
              )}
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
