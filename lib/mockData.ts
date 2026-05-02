import type { Lead, Advertiser, AutomationSequence, Package, Issue, ActivityItem, NewsletterPackage } from './types'

export const leads: Lead[] = [
  {
    id: 'lead-001',
    name: 'Margaret Chen',
    company: 'Chen Interiors',
    email: 'margaret@cheninteriors.com',
    phone: '(203) 555-0188',
    businessType: 'Interior Design / Decorating',
    goals: ['Brand Awareness', 'Lead Generation'],
    packageInterest: 'Preferred Partner',
    packageValue: 3400,
    issues: ['Spring 2025', 'Fall 2025'],
    estimatedValue: 6460,
    submittedAt: new Date(),
    status: 'new',
    source: 'website_form'
  },
  {
    id: 'lead-002',
    name: 'David Hartmann',
    company: 'Hartmann Kitchen & Bath',
    email: 'david@hartmannkb.com',
    phone: '(617) 555-0234',
    businessType: 'Kitchen & Bath',
    goals: ['Showcase a Project', 'Lead Generation'],
    packageInterest: 'Signature Partner',
    packageValue: 6800,
    issues: ['Summer 2025'],
    estimatedValue: 6800,
    submittedAt: new Date(Date.now() - 7200000),
    status: 'new',
    source: 'media_kit_download'
  },
  {
    id: 'lead-003',
    name: 'Amanda Torres',
    company: 'Coastal Stone & Tile',
    email: 'amanda@coastalstonetile.com',
    phone: '(401) 555-0167',
    businessType: 'Flooring & Surfaces',
    goals: ['Brand Awareness'],
    packageInterest: 'Brand Presence',
    packageValue: 1800,
    issues: ['Spring 2025'],
    estimatedValue: 1800,
    submittedAt: new Date(Date.now() - 86400000),
    status: 'contacted',
    source: 'website_form'
  },
  {
    id: 'lead-004',
    name: 'Robert Fielding',
    company: 'Wheatfield Landscaping',
    email: 'rob@wheatfieldlandscaping.com',
    phone: '(860) 555-0291',
    businessType: 'Landscape / Outdoor Living',
    goals: ['Local Market Presence', 'Brand Awareness'],
    packageInterest: 'Preferred Partner',
    packageValue: 3400,
    issues: ['Summer 2025', 'Fall 2025'],
    estimatedValue: 6460,
    submittedAt: new Date(Date.now() - 172800000),
    status: 'in_review',
    source: 'referral'
  },
  {
    id: 'lead-005',
    name: 'James Morrison',
    company: 'Morrison Architecture',
    email: 'james@morrisonarch.com',
    phone: '(508) 555-0142',
    businessType: 'Architecture / Design-Build',
    goals: ['Brand Awareness', 'Showcase a Project'],
    packageInterest: 'Custom',
    packageValue: null,
    issues: ['All 4 Issues'],
    estimatedValue: null,
    submittedAt: new Date(Date.now() - 259200000),
    status: 'proposal_sent',
    source: 'website_form'
  }
]

export const advertisers: Advertiser[] = [
  {
    id: 'adv-001',
    company: 'Stonington Kitchen & Bath',
    contact: 'Patricia Hennessey',
    email: 'patricia@stoningtonkb.com',
    businessType: 'Kitchen & Bath',
    package: 'Signature Partner',
    value: 6800,
    issues: ['Spring 2025'],
    renewalStatus: 'renewing',
    yearsAsAdvertiser: 6,
    lifetimeSpend: 28400
  },
  {
    id: 'adv-002',
    company: 'Harborview Interior Design',
    contact: 'Catherine Walsh',
    email: 'catherine@harborviewid.com',
    businessType: 'Interior Design',
    package: 'Preferred Partner',
    value: 3400,
    issues: ['Spring 2025'],
    renewalStatus: 'renewing',
    yearsAsAdvertiser: 3,
    lifetimeSpend: 11200
  },
  {
    id: 'adv-003',
    company: 'Riverside Architecture',
    contact: 'James Rourke',
    email: 'james@riversidearch.com',
    businessType: 'Architecture',
    package: 'Preferred Partner',
    value: 3400,
    issues: ['Spring 2025'],
    renewalStatus: 'at_risk',
    yearsAsAdvertiser: 2,
    lifetimeSpend: 8200
  },
  {
    id: 'adv-004',
    company: 'Greenwich Landscape Co.',
    contact: 'Tom Aldridge',
    email: 'tom@greenwichlandscape.com',
    businessType: 'Landscape / Outdoor Living',
    package: 'Brand Presence',
    value: 1800,
    issues: ['Spring 2025'],
    renewalStatus: 'new',
    yearsAsAdvertiser: 0,
    lifetimeSpend: 1800
  }
]

export const packages: Package[] = [
  {
    id: 'pkg-001',
    name: 'Brand Presence',
    price: 1800,
    annualPrice: 6200,
    annualDiscount: 14,
    description: 'Standard placement for emerging brands',
    inclusions: [
      { item: '1/4 Page Print Ad (one issue)', included: true },
      { item: 'Digital edition placement', included: true },
      { item: 'Website sidebar ad (1 month)', included: true },
      { item: 'Social media mention (1 post)', included: true },
      { item: 'Editorial feature', included: false },
      { item: 'Newsletter inclusion', included: false },
      { item: 'Dedicated account manager', included: false }
    ]
  },
  {
    id: 'pkg-002',
    name: 'Preferred Partner',
    price: 3400,
    annualPrice: 11600,
    annualDiscount: 15,
    description: 'Premium visibility with editorial integration',
    isPopular: true,
    inclusions: [
      { item: '1/2 Page Print Ad (one issue)', included: true },
      { item: 'Premium digital edition placement', included: true },
      { item: 'Website featured ad (1 month)', included: true },
      { item: 'Social media feature (3 posts)', included: true },
      { item: '200-word editorial mention', included: true },
      { item: 'Newsletter inclusion (1 issue)', included: true },
      { item: 'Dedicated account manager', included: false }
    ]
  },
  {
    id: 'pkg-003',
    name: 'Signature Partner',
    price: 6800,
    annualPrice: 23200,
    annualDiscount: 15,
    description: 'Full partnership with maximum exposure',
    inclusions: [
      { item: 'Full Page Print Ad (one issue)', included: true },
      { item: 'Premium cover-adjacent placement', included: true },
      { item: 'Website homepage feature (1 month)', included: true },
      { item: 'Social media campaign (6 posts + story)', included: true },
      { item: 'Full editorial feature article (500 words)', included: true },
      { item: 'Newsletter featured sponsor (1 issue)', included: true },
      { item: 'Dedicated account manager', included: true },
      { item: 'Quarterly performance reports', included: true },
      { item: 'Early access to next issue booking', included: true }
    ]
  }
]

export const issues: Issue[] = [
  {
    id: 'issue-001',
    name: 'New Beginnings',
    season: 'Spring',
    year: 2025,
    closeDate: 'Feb 14',
    theme: 'Outdoor living, spring renovation, fresh interiors, garden design',
    description: 'Spring 2025',
    spotsRemaining: 4,
    status: 'available'
  },
  {
    id: 'issue-002',
    name: 'The Good Life',
    season: 'Summer',
    year: 2025,
    closeDate: 'May 9',
    theme: 'Waterfront homes, entertaining spaces, pool and landscape, summer kitchens',
    description: 'Summer 2025',
    spotsRemaining: 7,
    status: 'available'
  },
  {
    id: 'issue-003',
    name: 'Harvest & Home',
    season: 'Fall',
    year: 2025,
    closeDate: 'Aug 8',
    theme: 'Cozy interiors, kitchen renovations, fireplaces, fall color palettes',
    description: 'Fall 2025',
    spotsRemaining: 12,
    status: 'most_popular'
  },
  {
    id: 'issue-004',
    name: 'At Home for the Holidays',
    season: 'Holiday',
    year: 2025,
    closeDate: 'Nov 7',
    theme: 'Holiday entertaining, luxury gifts, warm interiors, new year new home',
    description: 'Holiday 2025',
    spotsRemaining: 10,
    status: 'selling_fast'
  }
]

export const sequences: AutomationSequence[] = [
  {
    id: 'seq-001',
    name: 'New Lead Nurture',
    status: 'active',
    trigger: 'New advertiser inquiry or media kit download',
    emailCount: 5,
    activeProspects: 8,
    conversionsThisMonth: 2,
    avgOpenRate: 54,
    emails: [
      {
        day: 0,
        subject: 'Your NEHomeMag media kit is here',
        trigger: 'Sent immediately',
        openRate: 72,
        description: 'Delivers media kit, introduces audience data, sets expectation for follow-up.',
        previewText: 'Hi [First Name], thank you for your interest in advertising with NEHomeMag. Your media kit is attached...'
      },
      {
        day: 2,
        subject: 'How [similar business] grew with NEHomeMag',
        trigger: 'Day 2 — if no reply',
        openRate: 48,
        description: 'Social proof email with relevant testimonial and case study.'
      },
      {
        day: 5,
        subject: 'Spring 2025 — 4 spots remaining',
        trigger: 'Day 5 — if no reply',
        openRate: 61,
        description: 'Urgency email. Limited availability drives action.'
      },
      {
        day: 10,
        subject: 'Quick question, [First Name]',
        trigger: 'Day 10 — if no reply',
        openRate: 44,
        description: 'Short personal email removing barriers to respond.'
      },
      {
        day: 18,
        subject: 'Closing the loop on NEHomeMag advertising',
        trigger: 'Day 18 — if no reply',
        openRate: 38,
        description: 'Final email. Maintains relationship for future.'
      }
    ]
  },
  {
    id: 'seq-002',
    name: 'Media Kit Download Follow-Up',
    status: 'active',
    trigger: 'Media kit downloaded — no application submitted',
    emailCount: 3,
    activeProspects: 4,
    conversionsThisMonth: 1,
    avgOpenRate: 47
  },
  {
    id: 'seq-003',
    name: 'Advertiser Renewal',
    status: 'active',
    trigger: '60 days before contract expiry',
    emailCount: 5,
    activeProspects: 3,
    conversionsThisMonth: 2,
    avgOpenRate: 68,
    emails: [
      {
        day: -60,
        subject: 'Your early renewal offer — 5% discount',
        trigger: '60 days before expiry',
        openRate: 78,
        description: 'Early bird renewal with exclusive discount.'
      },
      {
        day: -30,
        subject: 'Renew your NEHomeMag partnership',
        trigger: '30 days before expiry',
        openRate: 72,
        description: 'Standard renewal invitation with benefits summary.'
      },
      {
        day: -14,
        subject: 'Spring 2025 booking now open',
        trigger: '14 days before expiry',
        openRate: 65,
        description: 'Urgency — next issue booking reminder.'
      },
      {
        day: -7,
        subject: 'Final renewal notice',
        trigger: '7 days before expiry',
        openRate: 58,
        description: 'Final notice with deadline emphasis.'
      },
      {
        day: -1,
        subject: 'Last chance to renew',
        trigger: '1 day before expiry',
        openRate: 52,
        description: 'Last chance email with clear deadline.'
      }
    ]
  },
  {
    id: 'seq-004',
    name: 'Lapsed Advertiser Reactivation',
    status: 'paused',
    trigger: '90 days after contract expires',
    emailCount: 3,
    activeProspects: 0,
    conversionsThisMonth: 0,
    avgOpenRate: 31
  }
]

export const activities: ActivityItem[] = [
  {
    id: 'act-001',
    type: 'lead',
    description: 'New lead: Margaret Chen (Interior Design) submitted application',
    timestamp: new Date(),
    dotColor: 'forest'
  },
  {
    id: 'act-002',
    type: 'download',
    description: 'Media kit downloaded by: david.h@hartmannkitchen.com',
    timestamp: new Date(Date.now() - 7200000),
    dotColor: 'gold'
  },
  {
    id: 'act-003',
    type: 'renewal',
    description: 'Stonington Kitchen & Bath confirmed Spring renewal · $6,800',
    timestamp: new Date(Date.now() - 86400000),
    dotColor: 'forest'
  },
  {
    id: 'act-004',
    type: 'automation',
    description: 'Automated renewal reminder sent to 4 advertisers',
    timestamp: new Date(Date.now() - 172800000),
    dotColor: 'muted'
  },
  {
    id: 'act-005',
    type: 'lead',
    description: 'New lead: Morrison Architecture submitted application',
    timestamp: new Date(Date.now() - 259200000),
    dotColor: 'forest'
  },
  {
    id: 'act-006',
    type: 'payment',
    description: 'Harborview Interior Design paid invoice #INV-2025-018 · $3,400',
    timestamp: new Date(Date.now() - 345600000),
    dotColor: 'success'
  }
]

export const newsletterPackages: NewsletterPackage[] = [
  {
    id: 'nl-001',
    name: 'Featured Banner',
    price: 380,
    description: '600×200px banner at top of newsletter',
    impressions: 8200,
    ctr: 2.8
  },
  {
    id: 'nl-002',
    name: 'Featured Partner Block',
    price: 680,
    description: 'Full sponsored content block with image + copy + CTA',
    impressions: 8200,
    ctr: 4.2
  },
  {
    id: 'nl-003',
    name: 'Exclusive Sponsor',
    price: 1200,
    description: 'Full newsletter sponsorship (name in subject line, multiple placements)',
    impressions: 8200,
    ctr: 6.1
  }
]

// Editorial calendar data
export interface EditorialCalendarIssue {
  issue: string
  theme: string
  onSaleDate: string
  adDeadline: string
  materialDeadline: string
  featuredCategories: string[]
  spotsRemaining: number
  totalSpots: number
}

export const mockEditorialCalendar: EditorialCalendarIssue[] = [
  {
    issue: 'Spring 2025',
    theme: 'Outdoor Living & Fresh Beginnings',
    onSaleDate: 'March 15',
    adDeadline: 'Feb 14',
    materialDeadline: 'Feb 21',
    featuredCategories: ['Landscape', 'Outdoor Furniture', 'Garden Design', 'Pools'],
    spotsRemaining: 4,
    totalSpots: 12
  },
  {
    issue: 'Summer 2025',
    theme: 'Waterfront Living & Entertaining',
    onSaleDate: 'June 15',
    adDeadline: 'May 9',
    materialDeadline: 'May 16',
    featuredCategories: ['Waterfront Homes', 'Summer Kitchens', 'Pool Design', 'Outdoor Living'],
    spotsRemaining: 7,
    totalSpots: 12
  },
  {
    issue: 'Fall 2025',
    theme: 'Harvest & Home',
    onSaleDate: 'September 15',
    adDeadline: 'Aug 8',
    materialDeadline: 'Aug 15',
    featuredCategories: ['Kitchen Design', 'Fireplaces', 'Cozy Interiors', 'Fall Colors'],
    spotsRemaining: 12,
    totalSpots: 12
  },
  {
    issue: 'Holiday 2025',
    theme: 'At Home for the Holidays',
    onSaleDate: 'December 1',
    adDeadline: 'Nov 7',
    materialDeadline: 'Nov 14',
    featuredCategories: ['Holiday Entertaining', 'Luxury Gifts', 'Warm Interiors', 'New Year'],
    spotsRemaining: 10,
    totalSpots: 12
  }
]

// Aliases for backward compatibility
export const mockLeads = leads
export const mockAdvertisers = advertisers
export const mockActiveAdvertisers = advertisers

export const businessTypes = [
  'Interior Design / Decorating',
  'Architecture / Design-Build',
  'Kitchen & Bath',
  'Home Builder / Developer',
  'Landscape / Outdoor Living',
  'Furniture & Home Decor',
  'Real Estate',
  'Flooring & Surfaces',
  'Lighting & Electrical',
  'Plumbing & Fixtures',
  'Windows & Doors',
  'Roofing & Siding',
  'HVAC & Home Systems',
  'Art & Accessories',
  'Other Home Services'
]

export const locations = [
  'Connecticut',
  'Massachusetts',
  'Rhode Island',
  'Multiple New England States',
  'Greater New England Region'
]

export const yearsInBusinessOptions = [
  'Less than 1',
  '1-3',
  '4-10',
  '10-20',
  '20+'
]

export const budgetRanges = [
  '$1,500 - $2,500',
  '$2,500 - $5,000',
  '$5,000 - $10,000',
  '$10,000+',
  "Let's discuss"
]

export const goals = [
  {
    id: 'brand-awareness',
    icon: 'Users',
    title: 'Brand Awareness',
    description: 'Build recognition in the New England home market'
  },
  {
    id: 'lead-generation',
    icon: 'Target',
    title: 'Lead Generation',
    description: 'Drive qualified inquiries to your business'
  },
  {
    id: 'local-presence',
    icon: 'MapPin',
    title: 'Local Market Presence',
    description: 'Establish authority in your geographic area'
  },
  {
    id: 'showcase-project',
    icon: 'Star',
    title: 'Showcase a Project',
    description: 'Feature a recent renovation or new build'
  },
  {
    id: 'promote-event',
    icon: 'Calendar',
    title: 'Promote an Event',
    description: 'Drive attendance to an opening, showroom event, or open house'
  },
  {
    id: 'client-retention',
    icon: 'RefreshCw',
    title: 'Client Retention',
    description: 'Stay top of mind with existing clients'
  }
]
