'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { MainNav } from '@/components/layout/MainNav'
import { StepIndicator } from '@/components/apply/StepIndicator'
import { Step1Business } from '@/components/apply/Step1Business'
import { Step2Goals } from '@/components/apply/Step2Goals'
import { Step3Packages } from '@/components/apply/Step3Packages'
import { Step4Review } from '@/components/apply/Step4Review'
import { LoadingButton } from '@/components/shared/LoadingButton'
import { useAppStore } from '@/store/appStore'
import { packages } from '@/lib/mockData'
import type { FormData } from '@/lib/types'

const steps = ['Your Business', 'Campaign Goals', 'Package Selection', 'Review & Submit']

function ApplyForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { addLead, addToast } = useAppStore()

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToContact, setAgreedToContact] = useState(false)

  const [allFormData, setAllFormData] = useState<{
    step1: FormData['step1'] | null
    step2: FormData['step2'] | null
    step3: FormData['step3'] | null
  }>({
    step1: null,
    step2: null,
    step3: null,
  })

  // Step 1 form
  const step1Form = useForm<FormData['step1']>({
    defaultValues: allFormData.step1 || undefined,
  })

  // Step 2 form
  const step2Form = useForm<FormData['step2']>({
    defaultValues: allFormData.step2 || { goals: [], issues: [] },
  })

  // Step 3 form
  const step3Form = useForm<FormData['step3']>({
    defaultValues: allFormData.step3 || undefined,
  })

  // Pre-select package from URL
  useEffect(() => {
    const preselectedPackage = searchParams.get('package')
    if (preselectedPackage && packages.some((p) => p.name === preselectedPackage)) {
      step3Form.setValue('package', preselectedPackage)
    }
  }, [searchParams, step3Form])

  const handleNext = async () => {
    if (currentStep === 1) {
      const isValid = await step1Form.trigger()
      if (isValid) {
        setAllFormData((prev) => ({ ...prev, step1: step1Form.getValues() }))
        setCurrentStep(2)
      }
    } else if (currentStep === 2) {
      const values = step2Form.getValues()
      if (!values.goals?.length) {
        step2Form.setError('goals', { message: 'Please select at least one goal' })
        return
      }
      if (!values.issues?.length) {
        step2Form.setError('issues', { message: 'Please select at least one issue' })
        return
      }
      if (!values.budget) {
        step2Form.setError('budget', { message: 'Please select a budget range' })
        return
      }
      setAllFormData((prev) => ({ ...prev, step2: values }))
      setCurrentStep(3)
    } else if (currentStep === 3) {
      const isValid = await step3Form.trigger()
      if (isValid) {
        setAllFormData((prev) => ({ ...prev, step3: step3Form.getValues() }))
        setCurrentStep(4)
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleEdit = (step: number) => {
    setCurrentStep(step)
  }

  const handleSubmit = async () => {
    if (!agreedToTerms || !agreedToContact) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Create lead
    const selectedPkg = packages.find((p) => p.name === allFormData.step3?.package)
    const isAnnual = allFormData.step2?.issues?.includes('All 4 Issues')
    const issueCount = isAnnual
      ? 4
      : (allFormData.step2?.issues?.filter((i) => i !== 'All 4 Issues').length || 1)
    
    const lead = {
      id: `lead-${Date.now()}`,
      name: allFormData.step1?.contactName || '',
      company: allFormData.step1?.businessName || '',
      email: allFormData.step1?.email || '',
      phone: allFormData.step1?.phone || '',
      businessType: allFormData.step1?.businessType || '',
      goals: allFormData.step2?.goals || [],
      packageInterest: allFormData.step3?.package || '',
      packageValue: selectedPkg?.price || null,
      issues: allFormData.step2?.issues || [],
      estimatedValue: selectedPkg ? selectedPkg.price * issueCount : null,
      submittedAt: new Date(),
      status: 'new' as const,
      source: 'website_form' as const,
    }

    addLead(lead)

    addToast({
      type: 'success',
      message: 'Application submitted successfully!',
    })

    setIsSubmitting(false)
    router.push(
      `/advertise/confirmation?name=${encodeURIComponent(allFormData.step1?.contactName || '')}`
    )
  }

  return (
    <div className="max-w-[720px] mx-auto">
      <StepIndicator currentStep={currentStep} steps={steps} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentStep === 1 && (
            <Step1Business
              register={step1Form.register}
              errors={step1Form.formState.errors}
            />
          )}

          {currentStep === 2 && (
            <Step2Goals
              register={step2Form.register}
              errors={step2Form.formState.errors}
              watch={step2Form.watch}
              setValue={step2Form.setValue}
            />
          )}

          {currentStep === 3 && (
            <Step3Packages
              register={step3Form.register}
              errors={step3Form.formState.errors}
              watch={step3Form.watch}
              selectedIssues={allFormData.step2?.issues || []}
            />
          )}

          {currentStep === 4 && allFormData.step1 && allFormData.step2 && allFormData.step3 && (
            <Step4Review
              formData={{
                step1: allFormData.step1,
                step2: allFormData.step2,
                step3: allFormData.step3,
              }}
              onEdit={handleEdit}
              agreedToTerms={agreedToTerms}
              setAgreedToTerms={setAgreedToTerms}
              agreedToContact={agreedToContact}
              setAgreedToContact={setAgreedToContact}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="mt-10 flex gap-4">
        {currentStep > 1 && (
          <button
            type="button"
            onClick={handleBack}
            className="btn-secondary flex-1 md:flex-none"
          >
            ← Back
          </button>
        )}

        {currentStep < 4 ? (
          <LoadingButton
            onClick={handleNext}
            variant="primary"
            className="flex-1 md:flex-none md:ml-auto"
          >
            Continue →
          </LoadingButton>
        ) : (
          <LoadingButton
            onClick={handleSubmit}
            variant="gold"
            isLoading={isSubmitting}
            loadingText="Submitting..."
            disabled={!agreedToTerms || !agreedToContact}
            className="flex-1 md:flex-none md:ml-auto h-14"
          >
            Submit Application →
          </LoadingButton>
        )}
      </div>
    </div>
  )
}

function ApplyFormFallback() {
  return (
    <div className="max-w-[720px] mx-auto">
      <div className="flex items-center justify-center gap-4 py-12">
        <div className="w-8 h-8 border-2 border-forest border-t-transparent rounded-full animate-spin" />
        <span className="text-text-muted">Loading application form...</span>
      </div>
    </div>
  )
}

export default function ApplyPage() {
  return (
    <>
      <MainNav />
      <main className="bg-cream min-h-screen py-16 px-8">
        <Suspense fallback={<ApplyFormFallback />}>
          <ApplyForm />
        </Suspense>
      </main>
    </>
  )
}
