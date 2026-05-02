'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/advertise', label: 'Advertise' },
  { href: '/advertise/packages', label: 'Packages' },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <nav className="h-[72px] bg-white border-b border-border-light sticky top-[41px] z-40">
      <div className="max-w-[1400px] mx-auto h-full px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/advertise" className="flex flex-col items-center gap-1">
          <span
            className="text-forest text-2xl font-light tracking-[0.3em]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            NE HOME
          </span>
          <div className="w-7 h-px bg-gold" />
          <span className="text-text-muted text-[9px] uppercase tracking-[0.2em]">
            Magazine
          </span>
        </Link>

        {/* Center Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || 
              (link.href !== '/advertise' && pathname.startsWith(link.href.split('#')[0]))
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-xs uppercase tracking-[0.08em] transition-colors relative py-1',
                  isActive 
                    ? 'text-forest font-medium' 
                    : 'text-text-secondary hover:text-forest'
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold" />
                )}
              </Link>
            )
          })}
        </div>

        {/* Right CTA */}
        <Link
          href="/advertise/apply"
          className="btn-primary text-[11px] px-6 py-3"
        >
          Advertise With Us
        </Link>
      </div>
    </nav>
  )
}
