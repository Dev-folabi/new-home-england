'use client'

import { motion } from 'framer-motion'
import { Users, Award, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Targeted Affluent Audience',
    description:
      'Our readers are homeowners actively planning renovations, new builds, and interior projects with budgets exceeding $100,000. These are high-intent buyers in your market.',
  },
  {
    icon: Award,
    title: 'Premium Brand Environment',
    description:
      "Your brand appears alongside New England's most beautiful homes and respected editorial content. The context elevates every advertisement we run.",
  },
  {
    icon: TrendingUp,
    title: 'Measurable Results',
    description:
      'Our advertisers average 3.2× ROI on their NEHomeMag placements. We track reader engagement and provide quarterly performance reports to every partner.',
  },
]

export function WhyAdvertiseSection() {
  return (
    <section className="bg-white py-24 px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-gold text-[11px] uppercase tracking-[0.12em] font-medium">
            Why NEHomeMag
          </span>
          <h2
            className="mt-3 text-forest text-4xl lg:text-[44px] max-w-[600px] mx-auto"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            The publication New England&apos;s home industry trusts.
          </h2>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <feature.icon className="w-7 h-7 text-forest mx-auto" strokeWidth={1.5} />
              <h3
                className="mt-5 text-forest text-2xl"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                {feature.title}
              </h3>
              <p className="mt-4 text-text-secondary text-[15px] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
