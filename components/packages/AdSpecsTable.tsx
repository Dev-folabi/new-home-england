'use client'

import { motion } from 'framer-motion'

const printSpecs = [
  { name: 'Full Page', dimensions: '8.5" × 11" + 0.125" bleed' },
  { name: 'Half Page (H)', dimensions: '8.5" × 5.375"' },
  { name: 'Half Page (V)', dimensions: '4.25" × 11"' },
  { name: 'Quarter Page', dimensions: '4.25" × 5.375"' },
  { name: 'Inside Cover', dimensions: '8.5" × 11" (premium)' },
  { name: 'Back Cover', dimensions: '8.5" × 11" (premium)' },
]

const digitalSpecs = [
  { name: 'Leaderboard', dimensions: '728 × 90px' },
  { name: 'Rectangle', dimensions: '300 × 250px' },
  { name: 'Skyscraper', dimensions: '160 × 600px' },
  { name: 'Mobile Banner', dimensions: '320 × 50px' },
  { name: 'Newsletter Banner', dimensions: '600 × 200px' },
]

export function AdSpecsTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white border border-border-light rounded p-12"
    >
      <h3
        className="text-forest text-[32px]"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      >
        Ad Specifications
      </h3>
      <p className="mt-2 text-text-secondary text-sm">
        All print ads must be submitted as print-ready PDF, minimum 300 DPI. Digital assets
        accepted as PNG, JPG, or GIF.
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-12">
        {/* Print Specs */}
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium mb-4">
            Print Specifications
          </h4>
          <div className="space-y-0">
            {printSpecs.map((spec) => (
              <div
                key={spec.name}
                className="flex justify-between items-center py-3 border-b border-border-light"
              >
                <span className="text-[13px] font-medium text-text-primary">
                  {spec.name}
                </span>
                <span className="text-[13px] font-mono text-text-secondary">
                  {spec.dimensions}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Specs */}
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.08em] text-text-muted font-medium mb-4">
            Digital Specifications
          </h4>
          <div className="space-y-0">
            {digitalSpecs.map((spec) => (
              <div
                key={spec.name}
                className="flex justify-between items-center py-3 border-b border-border-light"
              >
                <span className="text-[13px] font-medium text-text-primary">
                  {spec.name}
                </span>
                <span className="text-[13px] font-mono text-text-secondary">
                  {spec.dimensions}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
