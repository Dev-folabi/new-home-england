'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, FileText, AlertCircle } from 'lucide-react'
import { mockEditorialCalendar } from '@/lib/mockData'
import { getDaysUntilDate } from '@/lib/utils'
import { useAppStore } from '@/store/appStore'

export default function CalendarPage() {
  const { addToast } = useAppStore()

  const handleIssueClick = (issueName: string) => {
    addToast({
      type: 'info',
      title: 'Issue Details',
      message: `Opening details for ${issueName} (Demo mode)`
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-charcoal">Editorial Calendar</h1>
        <p className="text-text-muted mt-1">Upcoming issues and advertising deadlines</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockEditorialCalendar.map((issue, index) => {
          const daysUntilAd = getDaysUntilDate(issue.adDeadline)
          const daysUntilMaterial = getDaysUntilDate(issue.materialDeadline)
          const isUrgent = daysUntilAd <= 14

          return (
            <motion.div
              key={issue.issue}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleIssueClick(issue.issue)}
              className={`bg-white rounded-xl border p-6 cursor-pointer transition-all hover:shadow-md ${
                isUrgent ? 'border-warning/50 ring-1 ring-warning/20' : 'border-border'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {isUrgent && <AlertCircle className="w-4 h-4 text-warning" />}
                    <h3 className="text-lg font-serif text-charcoal">{issue.issue}</h3>
                  </div>
                  <p className="text-sm text-forest font-medium">{issue.theme}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  isUrgent 
                    ? 'bg-warning-light text-warning' 
                    : 'bg-forest-pale text-forest'
                }`}>
                  {daysUntilAd} days
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-2 text-text-muted">
                    <Calendar className="w-4 h-4" />
                    <span>On Sale:</span>
                  </div>
                  <span className="text-charcoal font-medium">{issue.onSaleDate}</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-2 text-text-muted">
                    <Clock className="w-4 h-4" />
                    <span>Ad Close:</span>
                  </div>
                  <span className={`font-medium ${isUrgent ? 'text-warning' : 'text-charcoal'}`}>
                    {issue.adDeadline}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-2 text-text-muted">
                    <FileText className="w-4 h-4" />
                    <span>Materials Due:</span>
                  </div>
                  <span className="text-charcoal font-medium">{issue.materialDeadline}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-text-muted mb-2">Featured Categories</p>
                <div className="flex flex-wrap gap-2">
                  {issue.featuredCategories.map((category) => (
                    <span 
                      key={category}
                      className="px-2 py-1 bg-warm-gray rounded text-xs text-charcoal"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-text-muted">
                  {issue.spotsRemaining} / {issue.totalSpots} premium spots available
                </span>
                <div className="w-24 h-2 bg-warm-gray rounded-full">
                  <div 
                    className="h-full bg-forest rounded-full transition-all"
                    style={{ width: `${(issue.spotsRemaining / issue.totalSpots) * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Timeline View */}
      <div className="mt-8 bg-white rounded-xl border border-border p-6">
        <h2 className="text-lg font-serif text-charcoal mb-6">Deadline Timeline</h2>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
          <div className="space-y-6">
            {mockEditorialCalendar.slice(0, 4).map((issue, index) => {
              const daysUntil = getDaysUntilDate(issue.adDeadline)
              return (
                <div key={`timeline-${issue.issue}`} className="relative pl-10">
                  <div className={`absolute left-2 w-5 h-5 rounded-full border-2 border-white ${
                    daysUntil <= 14 ? 'bg-warning' : 'bg-forest'
                  }`} />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-charcoal">{issue.issue} - Ad Close</p>
                      <p className="text-sm text-text-muted">{issue.adDeadline}</p>
                    </div>
                    <span className={`text-sm font-medium ${
                      daysUntil <= 14 ? 'text-warning' : 'text-text-muted'
                    }`}>
                      {daysUntil} days away
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
