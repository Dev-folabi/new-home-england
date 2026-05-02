'use client'

export function DemoBanner() {
  return (
    <div className="bg-forest text-white py-2.5 px-6 text-center text-xs font-medium tracking-wide">
      <span className="text-gold">✦</span>
      <span className="mx-2">
        Custom demo built for NEHomeMag — showing what your advertiser acquisition system could look like.
      </span>
      <span className="text-white/70">Built by Yusuf |</span>{' '}
      <a
        href="mailto:yusufafolabi95@gmail.com"
        className="text-white/85 hover:text-white hover:underline transition-colors"
      >
        yusufafolabi95@gmail.com
      </a>
    </div>
  )
}
