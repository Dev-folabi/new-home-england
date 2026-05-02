'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function FinalCTASection() {
  return (
    <section className="relative bg-forest py-24 px-12 text-center overflow-hidden">
      {/* Decorative diamond shape */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-gold/20 rotate-45"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative max-w-[600px] mx-auto"
      >
        <h2
          className="text-white text-4xl lg:text-[52px] font-light"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          Ready to reach New England&apos;s best home buyers?
        </h2>

        <p className="mt-4 text-white/65 text-base max-w-[520px] mx-auto">
          Join 140+ brands that trust NEHomeMag to connect them with motivated, high-value
          homeowners across New England.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/advertise/apply"
            className="btn-gold inline-flex items-center gap-2"
          >
            Apply to Advertise
          </Link>
          <Link
            href="/advertise/packages#media-kit"
            className="bg-transparent border border-white text-white px-8 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all duration-200 rounded-sm hover:bg-white/10"
          >
            Download Media Kit
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
