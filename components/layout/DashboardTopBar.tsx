'use client'

import { Bell } from 'lucide-react'

interface DashboardTopBarProps {
  title: string
}

export function DashboardTopBar({ title }: DashboardTopBarProps) {
  return (
    <header className="h-16 bg-white border-b border-border-light px-8 flex items-center justify-between">
      <h1
        className="text-forest text-2xl"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      >
        {title}
      </h1>

      <div className="flex items-center gap-4">
        {/* Deadline Badge */}
        <div className="bg-warning-light border border-warning/30 text-warning px-3.5 py-1.5 rounded-sm">
          <span className="text-[11px] uppercase tracking-[0.06em] font-medium">
            Spring 2025 closes in 23 days
          </span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-warm-gray rounded-sm transition-colors">
          <Bell className="w-5 h-5 text-text-secondary" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-error text-white text-[10px] rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">SR</span>
        </div>
      </div>
    </header>
  )
}
