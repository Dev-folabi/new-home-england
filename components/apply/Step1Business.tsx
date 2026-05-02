'use client'

import { UseFormRegister, FieldErrors } from 'react-hook-form'
import { businessTypes, locations, yearsInBusinessOptions } from '@/lib/mockData'
import type { FormData } from '@/lib/types'

interface Step1Props {
  register: UseFormRegister<FormData['step1']>
  errors: FieldErrors<FormData['step1']>
}

export function Step1Business({ register, errors }: Step1Props) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2
          className="text-forest text-4xl"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Tell us about your business
        </h2>
        <p className="mt-2 text-text-secondary text-sm">
          We review all applications to ensure the right fit for our readership.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Business Name *
          </label>
          <input
            {...register('businessName', { required: 'Business name is required' })}
            type="text"
            placeholder="Smith Interior Design"
            className="input-base"
          />
          {errors.businessName && (
            <p className="mt-1 text-xs text-error">{errors.businessName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Business Category *
          </label>
          <select
            {...register('businessType', { required: 'Please select a business type' })}
            className="input-base appearance-none bg-white cursor-pointer"
          >
            <option value="">Select a category</option>
            {businessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.businessType && (
            <p className="mt-1 text-xs text-error">{errors.businessType.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Your Website *
          </label>
          <input
            {...register('website', { required: 'Website is required' })}
            type="url"
            placeholder="www.smithinteriordesign.com"
            className="input-base"
          />
          {errors.website && (
            <p className="mt-1 text-xs text-error">{errors.website.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Your Full Name *
          </label>
          <input
            {...register('contactName', { required: 'Contact name is required' })}
            type="text"
            placeholder="Jane Smith"
            className="input-base"
          />
          {errors.contactName && (
            <p className="mt-1 text-xs text-error">{errors.contactName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Business Email *
          </label>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email',
              },
            })}
            type="email"
            placeholder="jane@smithdesign.com"
            className="input-base"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-error">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Phone Number *
          </label>
          <input
            {...register('phone', { required: 'Phone number is required' })}
            type="tel"
            placeholder="(203) 555-0182"
            className="input-base"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-error">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Primary Service Area *
          </label>
          <select
            {...register('location', { required: 'Please select a location' })}
            className="input-base appearance-none bg-white cursor-pointer"
          >
            <option value="">Select your area</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          {errors.location && (
            <p className="mt-1 text-xs text-error">{errors.location.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
            Years in Business
          </label>
          <div className="flex flex-wrap gap-3">
            {yearsInBusinessOptions.map((option) => (
              <label key={option} className="flex items-center">
                <input
                  {...register('yearsInBusiness')}
                  type="radio"
                  value={option}
                  className="sr-only peer"
                />
                <span className="px-4 py-2 border border-border rounded-sm text-sm cursor-pointer transition-all duration-200 peer-checked:border-forest peer-checked:bg-forest-pale peer-checked:text-forest hover:border-forest/50">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
