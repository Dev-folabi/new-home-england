'use client'

import { motion } from 'framer-motion'

export function NewsletterMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-[640px] mx-auto bg-white border border-border rounded overflow-hidden shadow-lg"
    >
      {/* Email Header */}
      <div className="bg-forest px-8 py-6 text-center">
        <p
          className="text-white text-xl tracking-[0.25em]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          NE HOME MAGAZINE
        </p>
        <p className="text-white/50 text-[10px] tracking-[0.12em] uppercase mt-2">
          The Weekly Digest · Thursday Edition
        </p>
      </div>

      {/* Hero Content */}
      <div className="p-8">
        <h3
          className="text-forest text-[28px]"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          This Week in New England Homes
        </h3>
        <p className="mt-3 text-text-secondary text-sm leading-relaxed">
          Discover the latest in luxury home design, from stunning waterfront properties in
          Newport to beautifully renovated Victorian gems in Cambridge. This week&apos;s edition
          features exclusive interviews with top New England architects...
        </p>
      </div>

      {/* Sponsored Section */}
      <div className="mx-8 mb-8">
        <div className="bg-gold-pale border border-gold-light rounded p-6">
          <span className="text-gold text-[9px] uppercase tracking-[0.12em] font-medium">
            Featured Partner
          </span>

          <div className="mt-4 flex gap-4">
            {/* Image Placeholder */}
            <div className="w-[120px] h-[90px] bg-warm-gray-2 rounded flex items-center justify-center flex-shrink-0">
              <span className="text-text-muted text-xs">120×90</span>
            </div>

            {/* Content */}
            <div>
              <p className="text-text-primary text-[15px] font-semibold">
                Stonington Kitchen & Bath
              </p>
              <p className="mt-1 text-text-secondary text-sm">
                Transform your kitchen with New England&apos;s premier design showroom. Now
                featuring the 2025 Sub-Zero and Wolf collection.
              </p>
              <a
                href="#"
                className="mt-2 inline-block text-forest text-sm hover:underline"
              >
                Learn More →
              </a>
            </div>
          </div>

          <p className="mt-4 text-text-muted text-[10px]">Sponsored content</p>
        </div>
      </div>

      {/* More Content */}
      <div className="px-8 pb-4">
        <div className="border-t border-border-light pt-6">
          <h4
            className="text-forest text-lg"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Featured Home: Coastal Retreat in Westport
          </h4>
          <p className="mt-2 text-text-secondary text-sm">
            A stunning 4,500 sq ft contemporary home with panoramic views of Long Island
            Sound...
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-warm-gray px-8 py-6 text-center">
        <p className="text-text-muted text-xs">
          © 2025 NEHomeMag · Unsubscribe · Manage Preferences
        </p>
      </div>
    </motion.div>
  )
}
