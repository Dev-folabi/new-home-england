'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StepIndicatorProps {
  currentStep: number
  steps: string[]
}

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-12">
      {steps.map((step, index) => {
        const stepNumber = index + 1
        const isCompleted = stepNumber < currentStep
        const isActive = stepNumber === currentStep
        const isUpcoming = stepNumber > currentStep

        return (
          <div key={step} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300',
                  isCompleted && 'bg-forest text-white',
                  isActive && 'border-2 border-forest text-forest',
                  isUpcoming && 'border border-border-dark text-text-muted'
                )}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" strokeWidth={2.5} />
                ) : (
                  stepNumber
                )}
              </div>
              <span
                className={cn(
                  'mt-2 text-xs uppercase tracking-[0.06em] whitespace-nowrap',
                  isActive && 'text-forest font-semibold',
                  isCompleted && 'text-forest',
                  isUpcoming && 'text-text-muted'
                )}
              >
                {step}
              </span>
            </div>

            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-16 md:w-24 h-0.5 mx-4 transition-all duration-300',
                  isCompleted ? 'bg-forest' : 'bg-border-light'
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
