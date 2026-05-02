'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calendar,
  Mail,
  DollarSign,
  Zap,
  Settings,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/leads', icon: Users, label: 'Leads' },
  { href: '/dashboard/advertisers', icon: Briefcase, label: 'Active Advertisers' },
  { href: '/dashboard/campaigns', icon: Calendar, label: 'Campaigns' },
  { href: '/newsletter', icon: Mail, label: 'Newsletter' },
  { href: '/dashboard/revenue', icon: DollarSign, label: 'Revenue' },
  { href: '/dashboard/automation', icon: Zap, label: 'Automation' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-[41px] w-[220px] h-[calc(100vh-41px)] bg-forest flex flex-col">
      {/* Logo */}
      <div className="px-6 py-6">
        <Link href="/advertise" className="flex flex-col items-start gap-1">
          <span
            className="text-white text-xl font-light tracking-[0.25em]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            NE HOME
          </span>
          <div className="w-7 h-px bg-gold" />
          <span className="text-white/40 text-[9px] uppercase tracking-[0.12em]">
            Publisher Portal
          </span>
        </Link>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 mt-4 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href !== '/dashboard' && pathname.startsWith(item.href))

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-sm text-xs uppercase tracking-[0.06em] transition-all duration-200 mb-1',
                isActive
                  ? 'bg-white/10 text-white border-l-[3px] border-gold'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
            >
              <item.icon className="w-4 h-4" strokeWidth={1.5} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">SR</span>
          </div>
          <div>
            <p className="text-white text-sm">Sarah R.</p>
            <p className="text-gold text-xs">Publisher</p>
          </div>
        </div>
        <button className="mt-3 flex items-center gap-2 text-white/40 text-xs hover:text-white transition-colors">
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
