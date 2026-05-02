'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Plus, Mail, Phone, ArrowUpRight, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockLeads } from '@/lib/mockData'
import { getStatusBadgeStyle, formatCurrency, formatRelativeTime } from '@/lib/utils'
import { useAppStore } from '@/store/appStore'

const statusLabels: Record<string, string> = {
  new: 'New',
  contacted: 'Contacted',
  in_review: 'In Review',
  proposal_sent: 'Proposal Sent',
  committed: 'Committed',
  lost: 'Lost'
}

export default function LeadsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const { addToast } = useAppStore()

  const filteredLeads = mockLeads.filter(lead => {
    const matchesSearch = lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleQuickAction = (action: string, leadName: string) => {
    addToast({
      type: 'success',
      title: 'Action Triggered',
      message: `${action} for ${leadName} (Demo mode)`
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif text-charcoal">Lead Pipeline</h1>
          <p className="text-text-muted mt-1">Manage and track all advertising inquiries</p>
        </div>
        <Button className="bg-forest hover:bg-forest-dark text-white gap-2">
          <Plus className="w-4 h-4" />
          Add Lead
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-border p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <Input
              placeholder="Search leads by business or contact name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-forest/20"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="in_review">In Review</option>
              <option value="proposal_sent">Proposal Sent</option>
              <option value="committed">Committed</option>
              <option value="lost">Lost</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Business</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Contact</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Category</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Est. Value</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Submitted</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead, index) => {
                const statusStyle = getStatusBadgeStyle(lead.status)
                return (
                  <motion.tr
                    key={lead.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border/50 hover:bg-warm-gray/30 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-forest-pale flex items-center justify-center text-forest font-medium">
                          {lead.company.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-charcoal">{lead.company}</p>
                          <p className="text-xs text-text-muted">{lead.source}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-charcoal">{lead.name}</p>
                      <p className="text-xs text-text-muted">{lead.email}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-charcoal">{lead.businessType}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                        {statusLabels[lead.status]}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-charcoal">
                        {lead.estimatedValue ? formatCurrency(lead.estimatedValue) : '—'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-text-muted">
                        {formatRelativeTime(lead.submittedAt)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleQuickAction('Email sent', lead.company)}
                          className="p-2 hover:bg-warm-gray rounded-lg transition-colors"
                          title="Send Email"
                        >
                          <Mail className="w-4 h-4 text-text-muted" />
                        </button>
                        <button
                          onClick={() => handleQuickAction('Call logged', lead.company)}
                          className="p-2 hover:bg-warm-gray rounded-lg transition-colors"
                          title="Log Call"
                        >
                          <Phone className="w-4 h-4 text-text-muted" />
                        </button>
                        <button
                          onClick={() => handleQuickAction('Details opened', lead.company)}
                          className="p-2 hover:bg-warm-gray rounded-lg transition-colors"
                          title="View Details"
                        >
                          <ArrowUpRight className="w-4 h-4 text-text-muted" />
                        </button>
                        <button
                          className="p-2 hover:bg-warm-gray rounded-lg transition-colors"
                          title="More Actions"
                        >
                          <MoreHorizontal className="w-4 h-4 text-text-muted" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filteredLeads.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-muted">No leads found matching your criteria</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-4 gap-4">
        {['new', 'contacted', 'proposal_sent', 'committed'].map((status) => {
          const count = mockLeads.filter(l => l.status === status).length
          const style = getStatusBadgeStyle(status)
          return (
            <div key={status} className="bg-white rounded-xl border border-border p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
                  {statusLabels[status]}
                </span>
                <span className="text-lg font-semibold text-charcoal">{count}</span>
              </div>
              <p className="text-xs text-text-muted">
                {formatCurrency(mockLeads.filter(l => l.status === status).reduce((sum, l) => sum + (l.estimatedValue || 0), 0))} pipeline value
              </p>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
