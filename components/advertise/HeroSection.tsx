'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

export function HeroSection() {
  return (
    <section className="relative h-[90vh] bg-forest overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.02) 40px,
            rgba(255,255,255,0.02) 41px
          )`,
        }}
      />

      {/* Decorative rectangle */}
      <div
        className="absolute -top-10 -right-15 w-[400px] h-[500px] border border-gold/20 rotate-[8deg]"
        style={{ right: '-60px' }}
      />

      {/* Content */}
      <div className="relative h-full max-w-[900px] mx-auto px-12 flex flex-col justify-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gold text-[11px] uppercase tracking-[0.15em] font-medium"
        >
          Reach New England&apos;s Most Discerning Homeowners
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 text-white text-6xl lg:text-7xl font-light leading-[1.1]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Advertise Where
          <br />
          New England&apos;s <em className="italic">Best</em>
          <br />
          Homes Begin.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-white/70 text-base font-light leading-relaxed max-w-[580px]"
        >
          NEHomeMag reaches 45,000+ affluent homeowners, designers, and builders across
          Connecticut, Massachusetts, and Rhode Island each quarter. When they&apos;re ready
          to invest in their homes, they&apos;re reading us.
        </motion.p>
      </div>

      {/* Stats row */}
      <div className="absolute mt-10 bottom-0 left-0 right-0 bg-white/[0.06] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-12 py-7 flex justify-center gap-20 flex-wrap">
          <StatItem value={45000} suffix="+" label="Quarterly Readers" />
          <StatItem value={18} suffix=" Years" label="Publishing Excellence" />
          <StatItem value={285} prefix="$" suffix="K" label="Avg. Household Income" />
          <StatItem value={4} suffix=" States" label="New England Coverage" />
        </div>
      </div>
    </section>
  )
}

function StatItem({
  value,
  prefix = '',
  suffix = '',
  label,
}: {
  value: number
  prefix?: string
  suffix?: string
  label: string
}) {
  return (
    <div className="text-center">
      <AnimatedCounter
        end={value}
        prefix={prefix}
        suffix={suffix}
        className="text-white text-4xl font-light"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      />
      <p className="mt-2 text-white/50 text-[11px] uppercase tracking-[0.1em]">{label}</p>
    </div>
  )
}
