'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { newsletterPackages } from '@/lib/mockData'
import { formatCurrency, cn } from '@/lib/utils'

export function NewsletterPackages() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {newsletterPackages.map((pkg, index) => (
        <motion.div
          key={pkg.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className={cn(
            'border border-border-light rounded p-8 transition-all duration-200 hover:shadow-lg',
            index === 1 ? 'bg-forest text-white' : 'bg-white'
          )}
        >
          <h3
            className={cn(
              'text-2xl',
              index === 1 ? 'text-white' : 'text-forest'
            )}
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            {pkg.name}
          </h3>

          <p
            className={cn(
              'mt-2 text-sm',
              index === 1 ? 'text-white/70' : 'text-text-secondary'
            )}
          >
            {pkg.description}
          </p>

          <div className="my-6 h-px bg-gold/30" />

          <p
            className={cn(
              'text-3xl',
              index === 1 ? 'text-white' : 'text-forest'
            )}
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            {formatCurrency(pkg.price)}
            <span className="text-base font-normal"> / issue</span>
          </p>

          <div className={cn('mt-4 space-y-2', index === 1 ? 'text-white/80' : 'text-text-secondary')}>
            <p className="text-sm">
              Est. impressions: {pkg.impressions.toLocaleString()}
            </p>
            <p className="text-sm">CTR avg: {pkg.ctr}%</p>
          </div>

          <Link
            href={`/advertise/apply?newsletter=${encodeURIComponent(pkg.name)}`}
            className={cn(
              'block mt-6 text-center py-3 text-xs font-semibold uppercase tracking-widest transition-all duration-200 rounded-sm',
              index === 1
                ? 'bg-gold text-white hover:bg-gold-light'
                : 'border border-forest text-forest hover:bg-forest/5'
            )}
          >
            Select This Option
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
