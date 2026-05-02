'use client'

import { motion } from 'framer-motion'
import { activities } from '@/lib/mockData'
import { formatRelativeTime, cn } from '@/lib/utils'

const dotColors = {
  forest: 'bg-forest',
  gold: 'bg-gold',
  amber: 'bg-warning',
  muted: 'bg-text-muted',
  success: 'bg-success',
}

export function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-white border border-border-light rounded p-5"
    >
      <h3
        className="text-forest text-xl mb-4"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      >
        Activity
      </h3>

      <div className="relative">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="relative flex gap-3 pb-4"
          >
            {/* Connecting Line */}
            {index < activities.length - 1 && (
              <div className="absolute left-[3.5px] top-4 bottom-0 w-px border-l border-dashed border-border-light" />
            )}

            {/* Dot */}
            <div
              className={cn(
                'w-2 h-2 rounded-full flex-shrink-0 mt-1.5',
                dotColors[activity.dotColor]
              )}
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-text-primary leading-relaxed">
                {activity.description}
              </p>
              <p className="text-xs text-text-muted mt-1">
                {formatRelativeTime(activity.timestamp)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
