import type { Metadata, Viewport } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { ToastSystem } from '@/components/shared/ToastSystem'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NEHomeMag — Advertiser Acquisition System Demo',
  description: 'Custom demo showing what a complete advertiser acquisition and retention system could look like for NEHomeMag.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#2C4A3E',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} bg-cream`}>
      <body className="font-sans antialiased bg-cream text-text-primary">
        <DemoBanner />
        {children}
        <ToastSystem />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
