'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { issues } from '@/lib/mockData'
import { cn } from '@/lib/utils'

const statusStyles = {
  available: { bg: 'bg-success-light', text: 'text-success', label: 'SPOTS REMAINING' },
  selling_fast: { bg: 'bg-error-light', text: 'text-error', label: 'SELLING FAST' },
  most_popular: { bg: 'bg-warning-light', text: 'text-warning', label: 'MOST POPULAR' },
  booking: { bg: 'bg-forest-pale', text: 'text-forest', label: 'BOOKING NOW' },
}

export function EditorialCalendar() {
  return (
    <section id="calendar" className="bg-warm-gray py-24 px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-gold text-[11px] uppercase tracking-[0.12em] font-medium">
            2025 Editorial Calendar
          </span>
          <h2
            className="mt-3 text-forest text-4xl lg:text-[44px] max-w-[600px] mx-auto"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Plan Your Campaign Around Our Coverage
          </h2>
          <p className="mt-4 text-text-secondary text-base max-w-[560px] mx-auto">
            Each issue is built around a theme that drives reader engagement. Align your
            advertising with the content your customers are already seeking.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {issues.map((issue, index) => (
            <motion.div
              key={issue.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-border-light rounded p-8 transition-all duration-200 hover:shadow-lg hover:border-l-4 hover:border-l-forest group"
            >
              <div className="flex justify-between items-start">
                <span className="text-text-muted text-[11px] uppercase tracking-[0.08em]">
                  {issue.season} {issue.year} · Closes {issue.closeDate}
                </span>
                {issue.status === 'most_popular' && (
                  <span className="badge-base bg-warning-light text-warning border border-warning/20">
                    Most Popular
                  </span>
                )}
              </div>

              <h3
                className="mt-3 text-forest text-[28px]"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {issue.name}
              </h3>

              <p className="mt-2 text-text-secondary text-sm">{issue.theme}</p>

              <div
                className={cn(
                  'mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-[10px] uppercase tracking-[0.08em] font-medium',
                  statusStyles[issue.status].bg,
                  statusStyles[issue.status].text
                )}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {issue.status === 'available' || issue.status === 'booking'
                  ? `${issue.spotsRemaining} ${statusStyles[issue.status].label}`
                  : statusStyles[issue.status].label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link href="/advertise/packages" className="btn-primary inline-flex items-center gap-2">
            View All Packages & Pricing
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
