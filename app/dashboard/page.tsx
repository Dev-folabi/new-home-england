'use client'

import { StatsRow } from '@/components/dashboard/StatsRow'
import { LeadsTable } from '@/components/dashboard/LeadsTable'
import { ActiveAdvertisers } from '@/components/dashboard/ActiveAdvertisers'
import { PipelineSummary } from '@/components/dashboard/PipelineSummary'
import { DeadlinesList } from '@/components/dashboard/DeadlinesList'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { ActivityFeed } from '@/components/dashboard/ActivityFeed'
import { motion } from 'framer-motion'

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-serif text-charcoal">Publisher Dashboard</h1>
        <p className="text-text-muted mt-1">Welcome back! Here&apos;s your advertising overview.</p>
      </div>

      {/* Stats Row */}
      <StatsRow />

      {/* Main Grid */}
      <div className="mt-6 grid lg:grid-cols-[1fr_380px] gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <LeadsTable />
          <ActiveAdvertisers />
          <ActivityFeed />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <PipelineSummary />
          <DeadlinesList />
          <QuickActions />
        </div>
      </div>
    </motion.div>
  )
}
