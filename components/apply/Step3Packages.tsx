'use client'

import { UseFormRegister, UseFormWatch, FieldErrors } from 'react-hook-form'
import { packages } from '@/lib/mockData'
import { formatCurrency, cn, calculateInvestmentSummary } from '@/lib/utils'
import type { FormData } from '@/lib/types'

interface Step3Props {
  register: UseFormRegister<FormData['step3']>
  errors: FieldErrors<FormData['step3']>
  watch: UseFormWatch<FormData['step3']>
  selectedIssues: string[]
}

export function Step3Packages({ register, errors, watch, selectedIssues }: Step3Props) {
  const selectedPackage = watch('package')
  const selectedPkg = packages.find((p) => p.name === selectedPackage)

  // Calculate issue count
  const isAnnual = selectedIssues.includes('All 4 Issues')
  const issueCount = isAnnual ? 4 : selectedIssues.filter((i) => i !== 'All 4 Issues').length

  const summary = selectedPkg
    ? calculateInvestmentSummary(selectedPkg.price, issueCount || 1, isAnnual)
    : null

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2
          className="text-forest text-4xl"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Choose your package
        </h2>
      </div>

      {/* Package Selection */}
      <div className="space-y-4">
        {packages.map((pkg) => {
          const isSelected = selectedPackage === pkg.name

          return (
            <label
              key={pkg.id}
              className={cn(
                'flex items-center gap-4 p-5 border rounded cursor-pointer transition-all duration-200',
                isSelected
                  ? 'bg-forest-pale border-2 border-forest'
                  : 'bg-white border-border hover:border-forest/50'
              )}
            >
              <input
                {...register('package', { required: 'Please select a package' })}
                type="radio"
                value={pkg.name}
                className="sr-only"
              />
              <span
                className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                  isSelected ? 'border-forest' : 'border-border-dark'
                )}
              >
                {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-forest" />}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <p
                    className={cn(
                      'text-lg font-medium',
                      isSelected ? 'text-forest' : 'text-text-primary'
                    )}
                  >
                    {pkg.name}
                  </p>
                  {pkg.isPopular && (
                    <span className="badge-base bg-gold text-white">Recommended</span>
                  )}
                </div>
                <p className="text-sm text-text-muted mt-1">
                  {pkg.inclusions
                    .filter((i) => i.included)
                    .slice(0, 3)
                    .map((i) => i.item.split('(')[0].trim())
                    .join(' + ')}
                </p>
              </div>
              <p
                className="text-xl text-forest"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {formatCurrency(pkg.price)}
                <span className="text-sm text-text-muted">/issue</span>
              </p>
            </label>
          )
        })}
        {errors.package && (
          <p className="mt-2 text-xs text-error">{errors.package.message}</p>
        )}
      </div>

      {/* Custom Package Note */}
      <div className="text-center">
        <p className="text-text-secondary text-sm">
          Need something custom? We build custom packages for multi-issue campaigns and
          category exclusives.
        </p>
        <a
          href="mailto:advertising@nehomemag.com"
          className="text-forest text-sm hover:underline"
        >
          Contact us about custom options →
        </a>
      </div>

      {/* Investment Summary */}
      {selectedPkg && summary && (
        <div className="bg-warm-gray border border-border-light rounded p-6">
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-4">
            Your Estimated Investment
          </label>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Package: {selectedPkg.name}</span>
              <span>{formatCurrency(selectedPkg.price)}/issue</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Issues: {issueCount || 1}</span>
              <span>×{issueCount || 1}</span>
            </div>
            {summary.discountPercent > 0 && (
              <div className="flex justify-between text-sm text-success">
                <span>Multi-issue discount ({summary.discountPercent}%)</span>
                <span>-{formatCurrency(summary.discount)}</span>
              </div>
            )}
            <div className="border-t border-border pt-3 mt-3">
              <div className="flex justify-between text-lg font-medium">
                <span>Estimated total:</span>
                <span
                  className="text-forest text-xl"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {formatCurrency(summary.total)}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-text-muted italic">
            Final pricing confirmed by your account manager. No payment required today.
          </p>
        </div>
      )}
    </div>
  )
}
