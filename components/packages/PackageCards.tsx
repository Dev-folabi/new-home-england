'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Layers, Star } from 'lucide-react'
import { packages, issues } from '@/lib/mockData'
import { formatCurrency, cn } from '@/lib/utils'

export function PackageCards() {
  const [selectedIssue, setSelectedIssue] = useState('Spring 2025')

  return (
    <div>
      {/* Issue Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {issues.map((issue) => (
          <button
            key={issue.id}
            onClick={() => setSelectedIssue(`${issue.season} ${issue.year}`)}
            className={cn(
              'px-5 py-2.5 text-xs uppercase tracking-[0.06em] font-medium rounded-sm border transition-all duration-200',
              selectedIssue === `${issue.season} ${issue.year}`
                ? 'bg-forest text-white border-forest'
                : 'bg-white text-text-secondary border-border hover:border-forest/50'
            )}
          >
            {issue.season} {issue.year}
          </button>
        ))}
      </div>

      {/* Package Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedIssue}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-3 gap-6"
        >
          {packages.map((pkg, index) => {
            const isPopular = pkg.isPopular

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={cn(
                  'relative rounded p-10 transition-all duration-200',
                  isPopular
                    ? 'bg-forest text-white'
                    : 'bg-white border border-border-light hover:shadow-lg'
                )}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <span className="absolute top-6 right-6 bg-gold text-white text-[10px] uppercase tracking-[0.08em] font-medium px-3 py-1 rounded-sm">
                    Most Popular
                  </span>
                )}

                {/* Icon */}
                {index === 0 && (
                  <Layers className="w-7 h-7 text-forest mb-4" strokeWidth={1.5} />
                )}
                {index === 2 && (
                  <Star className="w-7 h-7 text-forest mb-4" strokeWidth={1.5} />
                )}

                {/* Package Name */}
                <h3
                  className={cn(
                    'text-[28px]',
                    isPopular ? 'text-white' : 'text-forest'
                  )}
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {pkg.name}
                </h3>
                <p
                  className={cn(
                    'mt-2 text-sm',
                    isPopular ? 'text-white/70' : 'text-text-secondary'
                  )}
                >
                  {pkg.description}
                </p>

                {/* Divider */}
                <div
                  className={cn(
                    'my-6 h-px',
                    isPopular ? 'bg-gold/40' : 'bg-gold/30'
                  )}
                />

                {/* Inclusions */}
                <ul className="space-y-3">
                  {pkg.inclusions.map((inclusion) => (
                    <li key={inclusion.item} className="flex items-start gap-3">
                      {inclusion.included ? (
                        <Check
                          className={cn(
                            'w-4 h-4 flex-shrink-0 mt-0.5',
                            isPopular ? 'text-gold' : 'text-success'
                          )}
                        />
                      ) : (
                        <X
                          className={cn(
                            'w-4 h-4 flex-shrink-0 mt-0.5',
                            isPopular ? 'text-white/30' : 'text-border-dark'
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          'text-sm',
                          inclusion.included
                            ? isPopular
                              ? 'text-white'
                              : 'text-text-primary'
                            : isPopular
                            ? 'text-white/40'
                            : 'text-text-muted'
                        )}
                      >
                        {inclusion.item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="mt-7">
                  <span
                    className={cn(
                      'text-[10px] uppercase tracking-[0.1em]',
                      isPopular ? 'text-white/50' : 'text-text-muted'
                    )}
                  >
                    Investment
                  </span>
                  <p
                    className={cn(
                      'mt-1 text-4xl',
                      isPopular ? 'text-white' : 'text-forest'
                    )}
                    style={{ fontFamily: 'Cormorant Garamond, serif' }}
                  >
                    {formatCurrency(pkg.price)}
                    <span className="text-lg font-normal"> / issue</span>
                  </p>
                  <p
                    className={cn(
                      'mt-1 text-[13px]',
                      isPopular ? 'text-white/60' : 'text-text-muted'
                    )}
                  >
                    or {formatCurrency(pkg.annualPrice)} for all 4 issues (save{' '}
                    {pkg.annualDiscount}%)
                  </p>
                </div>

                {/* CTA */}
                <Link
                  href={`/advertise/apply?package=${encodeURIComponent(pkg.name)}`}
                  className={cn(
                    'block mt-6 text-center py-3.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200 rounded-sm',
                    isPopular
                      ? 'bg-gold text-white hover:bg-gold-light'
                      : 'border border-forest text-forest hover:bg-forest/5'
                  )}
                >
                  Select This Package
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
