'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check, FileText, Phone, Rocket } from 'lucide-react'
import { MainNav } from '@/components/layout/MainNav'

function ConfirmationContent() {
  const searchParams = useSearchParams()
  const firstName = searchParams.get('name')?.split(' ')[0] || 'there'

  return (
    <>
      <MainNav />
      <main className="bg-cream min-h-screen py-24 px-8">
        <div className="max-w-[680px] mx-auto text-center">
          {/* Animated Checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            className="w-20 h-20 mx-auto bg-success rounded-full flex items-center justify-center"
          >
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <Check className="w-10 h-10 text-white" strokeWidth={2.5} />
            </motion.div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-forest text-5xl"
            style={{ fontFamily: 'Cormorant Garamond, serif' }}
          >
            Application Received!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-text-secondary text-base max-w-[480px] mx-auto"
          >
            Thank you, {firstName}. Your advertising application has been received. A member
            of our team will be in touch within 1 business day to discuss your campaign.
          </motion.p>

          {/* What Happens Next */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 grid md:grid-cols-3 gap-8"
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-forest-pale rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-forest" />
              </div>
              <h3 className="mt-4 text-forest text-lg font-medium">Application Review</h3>
              <p className="mt-2 text-text-muted text-sm">
                Our advertising team reviews your application for audience fit.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-forest-pale rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-forest" />
              </div>
              <h3 className="mt-4 text-forest text-lg font-medium">Consultation Call</h3>
              <p className="mt-2 text-text-muted text-sm">
                We schedule a 20-minute call to discuss your campaign goals and finalize
                details.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 mx-auto bg-forest-pale rounded-full flex items-center justify-center">
                <Rocket className="w-5 h-5 text-forest" />
              </div>
              <h3 className="mt-4 text-forest text-lg font-medium">Campaign Launch</h3>
              <p className="mt-2 text-text-muted text-sm">
                Your ad is placed in the next available issue aligned with your goals.
              </p>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 bg-warm-gray rounded border border-border-light"
          >
            <p className="text-text-secondary text-sm">
              Questions? Contact our advertising team:
            </p>
            <p className="mt-2">
              <a
                href="mailto:advertising@nehomemag.com"
                className="text-forest font-medium hover:underline"
              >
                advertising@nehomemag.com
              </a>
              <span className="mx-2 text-text-muted">·</span>
              <span className="text-forest font-medium">(860) 555-0144</span>
            </p>
          </motion.div>

          {/* Return Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <Link href="/advertise" className="btn-secondary inline-flex items-center gap-2">
              ← Return to Homepage
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <ConfirmationContent />
    </Suspense>
  )
}
