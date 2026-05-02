'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, ChevronDown, ChevronUp } from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { cn } from '@/lib/utils'
import type { AutomationSequence } from '@/lib/types'

interface SequenceCardProps {
  sequence: AutomationSequence
  onToggle: () => void
}

export function SequenceCard({ sequence, onToggle }: SequenceCardProps) {
  const [isExpanded, setIsExpanded] = useState(sequence.id === 'seq-001')
  const { addToast } = useAppStore()

  const handleToggleStatus = () => {
    onToggle()
    addToast({
      type: 'success',
      message: `${sequence.name} ${sequence.status === 'active' ? 'paused' : 'activated'}`,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-border-light rounded overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 flex items-start justify-between">
        <div className="flex items-start gap-3">
          <Zap
            className={cn(
              'w-5 h-5 mt-0.5',
              sequence.status === 'active' ? 'text-forest' : 'text-text-muted'
            )}
          />
          <div>
            <div className="flex items-center gap-3">
              <h4 className="text-base font-semibold text-text-primary">
                {sequence.name}
              </h4>
              <span
                className={cn(
                  'badge-base',
                  sequence.status === 'active'
                    ? 'bg-success-light text-success'
                    : 'bg-warning-light text-warning'
                )}
              >
                {sequence.status === 'active' ? '● Active' : '● Paused'}
              </span>
            </div>
            <p className="mt-1 text-sm text-text-secondary">{sequence.trigger}</p>
            <p className="mt-2 text-xs text-text-muted">
              {sequence.emailCount} emails · Currently running for {sequence.activeProspects}{' '}
              prospects · {sequence.conversionsThisMonth} conversions this month
            </p>
          </div>
        </div>

        {/* Toggle Switch */}
        <button
          onClick={handleToggleStatus}
          className={cn(
            'relative w-12 h-6 rounded-full transition-colors',
            sequence.status === 'active' ? 'bg-forest' : 'bg-border-dark'
          )}
        >
          <span
            className={cn(
              'absolute top-1 w-4 h-4 bg-white rounded-full transition-transform',
              sequence.status === 'active' ? 'left-7' : 'left-1'
            )}
          />
        </button>
      </div>

      {/* Expand Button */}
      {sequence.emails && sequence.emails.length > 0 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-6 py-3 border-t border-border-light flex items-center justify-center gap-2 text-forest text-sm hover:bg-warm-gray/50 transition-colors"
        >
          {isExpanded ? (
            <>
              Hide email sequence <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              View email sequence <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      )}

      {/* Expanded Timeline */}
      <AnimatePresence>
        {isExpanded && sequence.emails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2">
              <div className="relative pl-8">
                {/* Vertical Line */}
                <div className="absolute left-[11px] top-4 bottom-4 w-px border-l border-dashed border-border" />

                {sequence.emails.map((email, index) => (
                  <div key={index} className="relative flex gap-4 pb-6 last:pb-0">
                    {/* Day Badge */}
                    <div className="absolute -left-8 flex items-center justify-center">
                      <span className="w-6 h-6 bg-forest text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                        D{email.day}
                      </span>
                    </div>

                    {/* Email Card */}
                    <div className="flex-1 bg-warm-gray border border-border-light rounded p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-text-primary">
                            {email.subject}
                          </p>
                          <p className="mt-1 text-xs text-text-muted italic">
                            {email.trigger}
                          </p>
                        </div>
                        <span className="badge-base bg-forest-pale text-forest">
                          {email.openRate}% avg open rate
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-text-secondary">
                        {email.description}
                      </p>

                      {/* Preview Text */}
                      {email.previewText && (
                        <div className="mt-3 bg-white border-l-[3px] border-forest p-3">
                          <p className="text-sm text-text-secondary italic">
                            &quot;{email.previewText}&quot;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
