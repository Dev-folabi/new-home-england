'use client'

import { motion } from 'framer-motion'

const stages = [
  { name: 'Leads', count: 12, value: 41200, percentage: 100 },
  { name: 'Contacted', count: 6, value: 23400, percentage: 70 },
  { name: 'Proposal Sent', count: 3, value: 14600, percentage: 45 },
  { name: 'Committed', count: 2, value: 8200, percentage: 25, isGold: true },
]

export function PipelineSummary() {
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
        Revenue Pipeline
      </h3>

      <div className="space-y-3">
        {stages.map((stage) => (
          <div key={stage.name}>
            <div
              className="relative h-11 rounded-sm overflow-hidden flex items-center px-4 justify-between"
              style={{
                width: `${stage.percentage}%`,
                background: stage.isGold
                  ? 'linear-gradient(90deg, #B8965A, #D4B483)'
                  : 'rgba(44, 74, 62, 0.15)',
              }}
            >
              <span
                className={`text-xs font-medium uppercase tracking-[0.04em] ${
                  stage.isGold ? 'text-white' : 'text-forest'
                }`}
              >
                {stage.name} ({stage.count})
              </span>
              <span
                className={`text-xs font-medium ${
                  stage.isGold ? 'text-white' : 'text-forest'
                }`}
              >
                ${stage.value.toLocaleString()} {stage.isGold ? 'confirmed' : 'potential'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
