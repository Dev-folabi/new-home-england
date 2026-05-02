import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Lead } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

export function formatRelativeTime(date: Date): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHours = Math.floor(diffMin / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSec < 60) return 'Just now'
  if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? '' : 's'} ago`
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  return formatDate(date)
}

export function calculateAnnualPrice(
  pricePerIssue: number,
  issues: number,
  discountPercent: number
): number {
  const baseTotal = pricePerIssue * issues
  const discount = baseTotal * (discountPercent / 100)
  return baseTotal - discount
}

export function getStatusBadgeStyle(status: string): { bg: string; text: string; border: string } {
  switch (status) {
    case 'new':
      return { bg: 'bg-forest', text: 'text-white', border: 'border-forest' }
    case 'contacted':
      return { bg: 'bg-info-light', text: 'text-info', border: 'border-info/30' }
    case 'in_review':
      return { bg: 'bg-gold-pale', text: 'text-warning', border: 'border-gold/30' }
    case 'proposal_sent':
      return { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' }
    case 'committed':
      return { bg: 'bg-success-light', text: 'text-success', border: 'border-success/30' }
    case 'lost':
      return { bg: 'bg-error-light', text: 'text-error', border: 'border-error/30' }
    default:
      return { bg: 'bg-warm-gray', text: 'text-text-muted', border: 'border-border' }
  }
}

export function getRenewalStatusStyle(status: string): { bg: string; text: string; icon?: string } {
  switch (status) {
    case 'renewing':
      return { bg: 'bg-success-light', text: 'text-success', icon: '✓' }
    case 'at_risk':
      return { bg: 'bg-warning-light', text: 'text-warning', icon: '⚠' }
    case 'not_renewing':
      return { bg: 'bg-error-light', text: 'text-error', icon: '✗' }
    case 'new':
      return { bg: 'bg-forest-pale', text: 'text-forest' }
    default:
      return { bg: 'bg-warm-gray', text: 'text-text-muted' }
  }
}

export function getLeadPipelineValue(leads: Lead[]): { total: number; byStage: Record<string, number> } {
  const byStage: Record<string, number> = {
    new: 0,
    contacted: 0,
    in_review: 0,
    proposal_sent: 0,
    committed: 0
  }

  let total = 0

  leads.forEach(lead => {
    const value = lead.estimatedValue || 0
    total += value
    if (byStage[lead.status] !== undefined) {
      byStage[lead.status] += value
    }
  })

  return { total, byStage }
}

export function calculateInvestmentSummary(
  packagePrice: number,
  issueCount: number,
  isAnnual: boolean = false
): { subtotal: number; discount: number; total: number; discountPercent: number } {
  const subtotal = packagePrice * issueCount
  let discountPercent = 0
  
  if (isAnnual || issueCount >= 4) {
    discountPercent = 15
  } else if (issueCount >= 2) {
    discountPercent = 5
  }
  
  const discount = subtotal * (discountPercent / 100)
  const total = subtotal - discount

  return { subtotal, discount, total, discountPercent }
}

export function getDaysUntilDate(dateString: string): number {
  const [month, day] = dateString.split(' ')
  const monthMap: Record<string, number> = {
    'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
    'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
  }
  
  const now = new Date()
  const targetDate = new Date(now.getFullYear(), monthMap[month], parseInt(day))
  
  if (targetDate < now) {
    targetDate.setFullYear(targetDate.getFullYear() + 1)
  }
  
  const diffMs = targetDate.getTime() - now.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}
