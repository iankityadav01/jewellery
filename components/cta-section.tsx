'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/cta-bg.png" 
          alt="Luxury Jewelry Craftsmanship" 
          className="w-full h-full object-cover object-center filter brightness-[0.3] dark:brightness-[0.2]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto backdrop-blur-sm bg-black/20 p-12 md:p-16 border border-white/10 rounded-sm">
          <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-6">
            Bespoke Creations
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-8 tracking-wide leading-tight">
            Design Your <br className="hidden md:block"/> Perfect Piece
          </h2>
          <div className="h-px w-16 bg-primary mx-auto mb-8"></div>
          <p className="font-body text-lg text-white/80 mb-12 leading-relaxed max-w-2xl mx-auto">
            Work with our master jewelers to create a custom masterpiece that perfectly captures your vision and unique story. From the initial sketch to the final polish, we guide you through an unforgettable journey.
          </p>
          <Link href="/contact">
            <button className="inline-flex items-center gap-4 px-10 py-5 bg-primary hover:bg-white text-primary-foreground hover:text-black font-body font-medium text-sm tracking-[0.1em] uppercase rounded-none transition-all duration-500 group">
              Start Your Design Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
