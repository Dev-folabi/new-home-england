'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { LoadingButton } from '@/components/shared/LoadingButton'
import { useAppStore } from '@/store/appStore'

const mediaKitSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  company: z.string().min(2, 'Company name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
})

type MediaKitFormData = z.infer<typeof mediaKitSchema>

export function MediaKitForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState('')
  const { addToast, addLead } = useAppStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MediaKitFormData>({
    resolver: zodResolver(mediaKitSchema),
  })

  const onSubmit = async (data: MediaKitFormData) => {
    setIsSubmitting(true)
    setSubmittedEmail(data.email)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Add to leads
    addLead({
      id: `lead-${Date.now()}`,
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || '',
      businessType: 'Unknown',
      goals: [],
      packageInterest: 'Media Kit Download',
      packageValue: null,
      issues: [],
      estimatedValue: null,
      submittedAt: new Date(),
      status: 'new',
      source: 'media_kit_download',
    })

    setIsSubmitting(false)
    setIsSuccess(true)

    addToast({
      type: 'success',
      message: `Media kit sent to ${data.email}`,
    })
  }

  return (
    <section id="media-kit" className="bg-warm-gray py-16 px-12">
      <div className="max-w-[480px] mx-auto text-center">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h3
                className="text-forest text-4xl"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Download the Full Media Kit
              </h3>
              <p className="mt-3 text-text-secondary text-sm">
                Includes full audience demographics, distribution map, editorial calendar, ad
                specifications, and case studies.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4 text-left">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
                    Your Name
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Jane Smith"
                    className="input-base"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-error">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
                    Company Name
                  </label>
                  <input
                    {...register('company')}
                    type="text"
                    placeholder="Smith Interior Design"
                    className="input-base"
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-error">{errors.company.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
                    Business Email
                  </label>
                  <input
                    {...register('email')}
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
                    Phone (Optional)
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="(203) 555-0182"
                    className="input-base"
                  />
                </div>

                <LoadingButton
                  type="submit"
                  variant="primary"
                  isLoading={isSubmitting}
                  loadingText="Sending..."
                  className="w-full h-[52px] mt-6"
                >
                  Send Me the Media Kit →
                </LoadingButton>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8"
            >
              {/* Animated Checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                className="w-16 h-16 mx-auto bg-forest rounded-full flex items-center justify-center"
              >
                <Check className="w-8 h-8 text-white" strokeWidth={2.5} />
              </motion.div>

              <h3
                className="mt-6 text-forest text-[28px]"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                Your media kit is on its way!
              </h3>
              <p className="mt-2 text-text-secondary text-sm">
                Check your inbox at {submittedEmail}. We&apos;ll also follow up within 1
                business day to answer any questions.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
