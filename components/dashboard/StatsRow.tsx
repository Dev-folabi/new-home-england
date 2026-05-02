'use client'

import { motion } from 'framer-motion'
import { DollarSign, Briefcase, Users, RefreshCw } from 'lucide-react'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

const stats = [
  {
    icon: DollarSign,
    label: 'Q1 2025 Revenue',
    value: 47200,
    prefix: '$',
    suffix: '',
    change: '↑ 18% from Q1 2024',
    changeColor: 'text-success',
  },
  {
    icon: Briefcase,
    label: 'Active Advertisers',
    value: 34,
    prefix: '',
    suffix: '',
    change: '↑ 6 from last quarter',
    changeColor: 'text-success',
  },
  {
    icon: Users,
    label: 'New Leads',
    value: 12,
    prefix: '',
    suffix: '',
    change: '3 pending response',
    changeColor: 'text-warning',
    iconColor: 'text-gold',
  },
  {
    icon: RefreshCw,
    label: 'Renewal Rate',
    value: 78,
    prefix: '',
    suffix: '%',
    change: '↑ 11% from last year',
    changeColor: 'text-success',
  },
]

export function StatsRow() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="bg-white border border-border-light rounded p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <stat.icon
              className={`w-5 h-5 ${stat.iconColor || 'text-forest'}`}
              strokeWidth={1.5}
            />
            <span className="text-[11px] uppercase tracking-[0.06em] text-text-muted font-medium">
              {stat.label}
            </span>
          </div>
          <AnimatedCounter
            end={stat.value}
            prefix={stat.prefix}
            suffix={stat.suffix}
            className="text-forest text-4xl"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          />
          <p className={`mt-1 text-xs ${stat.changeColor}`}>{stat.change}</p>
        </motion.div>
      ))}
    </div>
  )
}
