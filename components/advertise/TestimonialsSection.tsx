'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote:
      "We've been advertising in NEHomeMag for six years. It's consistently our highest-returning print investment. Our showroom gets calls specifically from people who saw us in the magazine.",
    name: 'Margaret L.',
    title: 'Owner',
    company: 'Stonington Kitchen & Bath, CT',
    result: '340% showroom inquiries',
  },
  {
    quote:
      "The editorial quality means our ads appear in a context that actually builds our brand. We're not just buying eyeballs — we're buying credibility with the right audience.",
    name: 'James R.',
    title: 'Principal',
    company: 'Riverside Architecture, MA',
    result: '12 new project leads',
  },
  {
    quote:
      "NEHomeMag is how we reach clients who don't find us through Google. High-net-worth homeowners who trust editorial recommendations over search ads.",
    name: 'Patricia H.',
    title: 'Director',
    company: 'Harborview Interior Design, RI',
    result: '$2.1M in attributed revenue',
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-24 px-12">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-gold text-[11px] uppercase tracking-[0.12em] font-medium">
            Advertiser Success Stories
          </span>
          <h2
            className="mt-3 text-forest text-4xl lg:text-[44px]"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Brands that grow with NEHomeMag
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-border-light rounded p-8 relative"
            >
              {/* Decorative quote mark */}
              <span
                className="absolute top-4 left-6 text-gold/20 text-7xl leading-none select-none"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="relative text-text-secondary text-[15px] leading-relaxed pt-8">
                {testimonial.quote}
              </p>

              <div className="mt-6">
                <p className="text-text-primary text-sm font-medium">
                  — {testimonial.name}, {testimonial.title}
                </p>
                <p className="text-text-muted text-sm">{testimonial.company}</p>
              </div>

              <div className="mt-5 inline-block bg-forest-pale border border-forest/15 rounded-sm px-3 py-1.5">
                <span className="text-forest text-[11px] font-semibold">
                  ↑ {testimonial.result}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
