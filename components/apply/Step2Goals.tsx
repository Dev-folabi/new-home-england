'use client'

import { UseFormRegister, UseFormWatch, UseFormSetValue, FieldErrors } from 'react-hook-form'
import { Users, Target, MapPin, Star, Calendar, RefreshCw, Check } from 'lucide-react'
import { goals, issues, budgetRanges } from '@/lib/mockData'
import { cn } from '@/lib/utils'
import type { FormData } from '@/lib/types'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  Target,
  MapPin,
  Star,
  Calendar,
  RefreshCw,
}

interface Step2Props {
  register: UseFormRegister<FormData['step2']>
  errors: FieldErrors<FormData['step2']>
  watch: UseFormWatch<FormData['step2']>
  setValue: UseFormSetValue<FormData['step2']>
}

export function Step2Goals({ register, errors, watch, setValue }: Step2Props) {
  const selectedGoals = watch('goals') || []
  const selectedIssues = watch('issues') || []
  const selectedBudget = watch('budget')

  const toggleGoal = (goalTitle: string) => {
    const current = selectedGoals || []
    const updated = current.includes(goalTitle)
      ? current.filter((g) => g !== goalTitle)
      : [...current, goalTitle]
    setValue('goals', updated)
  }

  const toggleIssue = (issueName: string) => {
    const current = selectedIssues || []
    const updated = current.includes(issueName)
      ? current.filter((i) => i !== issueName)
      : [...current, issueName]
    setValue('issues', updated)
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2
          className="text-forest text-4xl"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          What are you hoping to achieve?
        </h2>
      </div>

      {/* Goals Selection */}
      <div>
        <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-4">
          Primary Goals (Select all that apply) *
        </label>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((goal) => {
            const Icon = iconMap[goal.icon]
            const isSelected = selectedGoals?.includes(goal.title)

            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => toggleGoal(goal.title)}
                className={cn(
                  'relative p-5 border rounded text-left transition-all duration-200',
                  isSelected
                    ? 'bg-forest-pale border-2 border-forest'
                    : 'bg-white border-border hover:border-forest/50'
                )}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 w-4 h-4 bg-forest rounded-full flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                  </span>
                )}
                <Icon
                  className={cn(
                    'w-6 h-6 mb-3',
                    isSelected ? 'text-forest' : 'text-text-muted'
                  )}
                />
                <p
                  className={cn(
                    'text-sm font-medium',
                    isSelected ? 'text-forest' : 'text-text-primary'
                  )}
                >
                  {goal.title}
                </p>
                <p className="mt-1 text-xs text-text-muted">{goal.description}</p>
              </button>
            )
          })}
        </div>
        {errors.goals && (
          <p className="mt-2 text-xs text-error">{errors.goals.message}</p>
        )}
      </div>

      {/* Issue Selection */}
      <div>
        <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-4">
          Issue Preference *
        </label>
        <div className="space-y-3">
          {issues.map((issue) => {
            const isSelected = selectedIssues?.includes(`${issue.season} ${issue.year}`)

            return (
              <label
                key={issue.id}
                className={cn(
                  'flex items-center gap-3 p-4 border rounded cursor-pointer transition-all duration-200',
                  isSelected
                    ? 'bg-forest-pale border-2 border-forest'
                    : 'bg-white border-border hover:border-forest/50'
                )}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleIssue(`${issue.season} ${issue.year}`)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'w-[18px] h-[18px] border rounded-sm flex items-center justify-center flex-shrink-0',
                    isSelected ? 'bg-forest border-forest' : 'border-border'
                  )}
                >
                  {isSelected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                </span>
                <span className="text-sm text-text-primary">
                  {issue.season} {issue.year} (Closes {issue.closeDate})
                </span>
                {issue.status === 'most_popular' && (
                  <span className="badge-base bg-warning-light text-warning ml-auto">
                    Popular
                  </span>
                )}
              </label>
            )
          })}
          <label
            className={cn(
              'flex items-center gap-3 p-4 border rounded cursor-pointer transition-all duration-200',
              selectedIssues?.includes('All 4 Issues')
                ? 'bg-forest-pale border-2 border-forest'
                : 'bg-white border-border hover:border-forest/50'
            )}
          >
            <input
              type="checkbox"
              checked={selectedIssues?.includes('All 4 Issues')}
              onChange={() => toggleIssue('All 4 Issues')}
              className="sr-only"
            />
            <span
              className={cn(
                'w-[18px] h-[18px] border rounded-sm flex items-center justify-center flex-shrink-0',
                selectedIssues?.includes('All 4 Issues')
                  ? 'bg-forest border-forest'
                  : 'border-border'
              )}
            >
              {selectedIssues?.includes('All 4 Issues') && (
                <Check className="w-3 h-3 text-white" strokeWidth={3} />
              )}
            </span>
            <span className="text-sm text-text-primary">
              All 4 Issues (Annual Partner — save 15%)
            </span>
          </label>
        </div>
        {errors.issues && (
          <p className="mt-2 text-xs text-error">{errors.issues.message}</p>
        )}
      </div>

      {/* Budget Range */}
      <div>
        <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-4">
          Approximate Budget *
        </label>
        <div className="flex flex-wrap gap-3">
          {budgetRanges.map((range) => (
            <label key={range} className="flex items-center">
              <input
                {...register('budget', { required: 'Please select a budget range' })}
                type="radio"
                value={range}
                className="sr-only peer"
              />
              <span
                className={cn(
                  'px-4 py-2.5 border rounded-sm text-sm cursor-pointer transition-all duration-200',
                  selectedBudget === range
                    ? 'border-forest bg-forest-pale text-forest font-medium'
                    : 'border-border hover:border-forest/50'
                )}
              >
                {range}
              </span>
            </label>
          ))}
        </div>
        {errors.budget && (
          <p className="mt-2 text-xs text-error">{errors.budget.message}</p>
        )}
      </div>

      {/* Additional Notes */}
      <div>
        <label className="block text-[11px] uppercase tracking-[0.1em] text-text-muted font-medium mb-2">
          Anything else we should know?
        </label>
        <textarea
          {...register('notes')}
          rows={4}
          placeholder="Previous advertising experience, specific campaign ideas, questions about our audience..."
          className="input-base resize-none"
        />
      </div>
    </div>
  )
}
