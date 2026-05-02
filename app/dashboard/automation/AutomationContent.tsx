'use client'

import { motion } from 'framer-motion'
import { Mail, MousePointerClick, Users, TrendingUp } from 'lucide-react'
import { useAppStore } from '@/store/appStore'
import { SequenceCard } from '@/components/automation/SequenceCard'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

const stats = [
  { icon: Mail, label: 'Active Sequences', value: 4, suffix: '' },
  { icon: MousePointerClick, label: 'Emails Sent This Month', value: 127, suffix: '' },
  { icon: TrendingUp, label: 'Average Open Rate', value: 54, suffix: '%' },
  { icon: Users, label: 'Conversions This Month', value: 3, suffix: ' new advertisers' },
]

export function AutomationContent() {
  const { sequences, toggleSequence } = useAppStore()

  return (
    <main className="p-6">
      {/* Page Header */}
      <div className="mb-8">
        <span className="text-gold text-[11px] uppercase tracking-[0.12em] font-medium">
          Automation System
        </span>
        <h2
          className="mt-2 text-forest text-4xl"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Email sequences running in the background.
        </h2>
        <p className="mt-2 text-text-secondary text-base max-w-[600px]">
          Every lead, every advertiser, and every renewal is managed automatically. No manual
          follow-up required.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white border border-border-light rounded p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <stat.icon className="w-5 h-5 text-forest" strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.06em] text-text-muted font-medium">
                {stat.label}
              </span>
            </div>
            <AnimatedCounter
              end={stat.value}
              suffix={stat.suffix}
              className="text-forest text-3xl"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            />
          </motion.div>
        ))}
      </div>

      {/* Sequence Cards */}
      <div className="space-y-4">
        {sequences.map((sequence) => (
          <SequenceCard
            key={sequence.id}
            sequence={sequence}
            onToggle={() => toggleSequence(sequence.id)}
          />
        ))}
      </div>
    </main>
  )
}
