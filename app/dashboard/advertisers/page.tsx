'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Download, RefreshCw, AlertTriangle, Check, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockActiveAdvertisers } from '@/lib/mockData'
import { getRenewalStatusStyle, formatCurrency } from '@/lib/utils'
import { useAppStore } from '@/store/appStore'

const renewalLabels: Record<string, string> = {
  renewing: 'Renewing',
  at_risk: 'At Risk',
  not_renewing: 'Not Renewing',
  new: 'New'
}

export default function AdvertisersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRenewal, setFilterRenewal] = useState<string>('all')
  const { addToast } = useAppStore()

  const filteredAdvertisers = mockActiveAdvertisers.filter(adv => {
    const matchesSearch = adv.company.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterRenewal === 'all' || adv.renewalStatus === filterRenewal
    return matchesSearch && matchesFilter
  })

  const handleAction = (action: string, name: string) => {
    addToast({
      type: 'success',
      title: 'Action Triggered',
      message: `${action} for ${name} (Demo mode)`
    })
  }

  const totalRevenue = mockActiveAdvertisers.reduce((sum, adv) => sum + adv.value, 0)
  const renewingCount = mockActiveAdvertisers.filter(a => a.renewalStatus === 'renewing').length
  const atRiskCount = mockActiveAdvertisers.filter(a => a.renewalStatus === 'at_risk').length

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif text-charcoal">Active Advertisers</h1>
          <p className="text-text-muted mt-1">Manage your current advertising partners</p>
        </div>
        <Button 
          onClick={() => handleAction('Export initiated', 'all advertisers')}
          variant="outline"
          className="gap-2"
        >
          <Download className="w-4 h-4" />
          Export List
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-border p-5">
          <p className="text-sm text-text-muted mb-1">Total Advertisers</p>
          <p className="text-2xl font-semibold text-charcoal">{mockActiveAdvertisers.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-5">
          <p className="text-sm text-text-muted mb-1">Total Revenue</p>
          <p className="text-2xl font-semibold text-forest">{formatCurrency(totalRevenue)}</p>
        </div>
        <div className="bg-white rounded-xl border border-border p-5">
          <p className="text-sm text-text-muted mb-1">Renewing</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-semibold text-charcoal">{renewingCount}</p>
            <Check className="w-5 h-5 text-success" />
          </div>
        </div>
        <div className="bg-white rounded-xl border border-border p-5">
          <p className="text-sm text-text-muted mb-1">At Risk</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-semibold text-charcoal">{atRiskCount}</p>
            <AlertTriangle className="w-5 h-5 text-warning" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-border p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <Input
              placeholder="Search advertisers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <select
              value={filterRenewal}
              onChange={(e) => setFilterRenewal(e.target.value)}
              className="border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-forest/20"
            >
              <option value="all">All Status</option>
              <option value="renewing">Renewing</option>
              <option value="at_risk">At Risk</option>
              <option value="not_renewing">Not Renewing</option>
              <option value="new">New</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Business</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Package</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Issues</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Value</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Renewal Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Years</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAdvertisers.map((advertiser, index) => {
                const renewalStyle = getRenewalStatusStyle(advertiser.renewalStatus)
                return (
                  <motion.tr
                    key={advertiser.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border/50 hover:bg-warm-gray/30 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gold-pale flex items-center justify-center text-gold font-medium">
                          {advertiser.company.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-charcoal">{advertiser.company}</p>
                          <p className="text-xs text-text-muted">{advertiser.contact}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-charcoal">{advertiser.package}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-charcoal">{advertiser.issues.join(', ')}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-charcoal">{formatCurrency(advertiser.value)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${renewalStyle.bg} ${renewalStyle.text}`}>
                        {renewalStyle.icon && <span>{renewalStyle.icon}</span>}
                        {renewalLabels[advertiser.renewalStatus]}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-text-muted">{advertiser.yearsAsAdvertiser} yr{advertiser.yearsAsAdvertiser !== 1 ? 's' : ''}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleAction('Renewal outreach started', advertiser.company)}
                          className="p-2 hover:bg-warm-gray rounded-lg transition-colors"
                          title="Start Renewal"
                        >
                          <RefreshCw className="w-4 h-4 text-text-muted" />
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

        {filteredAdvertisers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-muted">No advertisers found matching your criteria</p>
          </div>
        )}
      </div>
    </motion.div>
  )
}
