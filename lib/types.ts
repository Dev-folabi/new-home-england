export interface Lead {
  id: string
  name: string
  company: string
  email: string
  phone: string
  businessType: string
  goals: string[]
  packageInterest: string
  packageValue: number | null
  issues: string[]
  estimatedValue: number | null
  submittedAt: Date
  status: 'new' | 'contacted' | 'in_review' | 'proposal_sent' | 'committed' | 'lost'
  source: 'website_form' | 'media_kit_download' | 'referral' | 'direct'
}

export interface Advertiser {
  id: string
  company: string
  contact: string
  email: string
  businessType: string
  package: 'Brand Presence' | 'Preferred Partner' | 'Signature Partner' | 'Custom'
  value: number
  issues: string[]
  renewalStatus: 'renewing' | 'at_risk' | 'not_renewing' | 'new'
  yearsAsAdvertiser: number
  lifetimeSpend: number
}

export interface Package {
  id: string
  name: string
  price: number
  annualPrice: number
  annualDiscount: number
  description: string
  inclusions: PackageInclusion[]
  isPopular?: boolean
}

export interface PackageInclusion {
  item: string
  included: boolean
}

export interface AutomationSequence {
  id: string
  name: string
  status: 'active' | 'paused'
  trigger: string
  emailCount: number
  activeProspects: number
  conversionsThisMonth: number
  avgOpenRate: number
  emails?: SequenceEmail[]
}

export interface SequenceEmail {
  day: number
  subject: string
  trigger: string
  openRate: number
  description: string
  previewText?: string
}

export interface FormData {
  step1: {
    businessName: string
    businessType: string
    website: string
    contactName: string
    email: string
    phone: string
    location: string
    yearsInBusiness: string
  }
  step2: {
    goals: string[]
    issues: string[]
    budget: string
    notes: string
  }
  step3: {
    package: string
  }
}

export interface Toast {
  id: string
  type: 'success' | 'warning' | 'info' | 'error'
  message: string
  duration?: number
}

export interface Issue {
  id: string
  name: string
  season: string
  year: number
  closeDate: string
  theme: string
  description: string
  spotsRemaining: number
  status: 'available' | 'selling_fast' | 'most_popular' | 'booking'
}

export interface ActivityItem {
  id: string
  type: 'lead' | 'download' | 'renewal' | 'automation' | 'payment'
  description: string
  timestamp: Date
  dotColor: 'forest' | 'gold' | 'amber' | 'muted' | 'success'
}

export interface NewsletterPackage {
  id: string
  name: string
  price: number
  description: string
  impressions: number
  ctr: number
}
