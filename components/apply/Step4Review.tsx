'use client'

import { packages } from '@/lib/mockData'
import { formatCurrency, calculateInvestmentSummary } from '@/lib/utils'
import type { FormData } from '@/lib/types'

interface Step4Props {
  formData: {
    step1: FormData['step1']
    step2: FormData['step2']
    step3: FormData['step3']
  }
  onEdit: (step: number) => void
  agreedToTerms: boolean
  setAgreedToTerms: (value: boolean) => void
  agreedToContact: boolean
  setAgreedToContact: (value: boolean) => void
}

export function Step4Review({
  formData,
  onEdit,
  agreedToTerms,
  setAgreedToTerms,
  agreedToContact,
  setAgreedToContact,
}: Step4Props) {
  const selectedPkg = packages.find((p) => p.name === formData.step3?.package)
  const isAnnual = formData.step2?.issues?.includes('All 4 Issues')
  const issueCount = isAnnual
    ? 4
    : (formData.step2?.issues?.filter((i) => i !== 'All 4 Issues').length || 1)
  const summary = selectedPkg
    ? calculateInvestmentSummary(selectedPkg.price, issueCount, isAnnual)
    : null

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2
          className="text-forest text-4xl"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Review your application
        </h2>
        <p className="mt-2 text-text-secondary text-sm">
          Please review before submitting. No payment is required today — our team will be in
          touch within 1 business day.
        </p>
      </div>

      {/* Review Card */}
      <div className="bg-white border border-border-light rounded p-8 space-y-6">
        {/* Business Section */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium">
              Your Business
            </span>
            <button
              type="button"
              onClick={() => onEdit(1)}
              className="text-xs text-forest hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p>
              <span className="text-text-muted">Business:</span>{' '}
              {formData.step1?.businessName}
            </p>
            <p>
              <span className="text-text-muted">Category:</span>{' '}
              {formData.step1?.businessType}
            </p>
            <p>
              <span className="text-text-muted">Website:</span> {formData.step1?.website}
            </p>
            <p>
              <span className="text-text-muted">Contact:</span>{' '}
              {formData.step1?.contactName} · {formData.step1?.email} ·{' '}
              {formData.step1?.phone}
            </p>
            <p>
              <span className="text-text-muted">Location:</span> {formData.step1?.location}
            </p>
          </div>
        </div>

        <div className="border-t border-border-light" />

        {/* Goals Section */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium">
              Campaign Goals
            </span>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="text-xs text-forest hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-text-muted">Primary goals:</span>{' '}
              <span className="inline-flex flex-wrap gap-2">
                {formData.step2?.goals?.map((goal) => (
                  <span
                    key={goal}
                    className="inline-block bg-forest-pale text-forest text-xs px-2 py-1 rounded"
                  >
                    {goal}
                  </span>
                ))}
              </span>
            </p>
            <p>
              <span className="text-text-muted">Issues:</span>{' '}
              {formData.step2?.issues?.join(', ')}
            </p>
            <p>
              <span className="text-text-muted">Budget:</span> {formData.step2?.budget}
            </p>
            {formData.step2?.notes && (
              <p>
                <span className="text-text-muted">Notes:</span> {formData.step2.notes}
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-border-light" />

        {/* Package Section */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium">
              Selected Package
            </span>
            <button
              type="button"
              onClick={() => onEdit(3)}
              className="text-xs text-forest hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="space-y-1 text-sm">
            <p>
              <span className="text-text-muted">Package:</span> {formData.step3?.package}
            </p>
            {selectedPkg && (
              <p>
                <span className="text-text-muted">Price:</span>{' '}
                {formatCurrency(selectedPkg.price)} / issue
              </p>
            )}
            {summary && (
              <p className="text-lg font-medium text-forest">
                Total estimated: {formatCurrency(summary.total)}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Agreement Checkboxes */}
      <div className="space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-border text-forest focus:ring-forest"
          />
          <span className="text-sm text-text-secondary">
            I confirm that the information above is accurate and I am authorized to make
            advertising decisions for this business.
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreedToContact}
            onChange={(e) => setAgreedToContact(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-border text-forest focus:ring-forest"
          />
          <span className="text-sm text-text-secondary">
            I agree to be contacted by the NEHomeMag advertising team within 1 business day.
          </span>
        </label>
      </div>
    </div>
  )
}
