'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function BespokeSection() {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1">
            <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">
              Custom Creations
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6 tracking-wide">
              Bespoke Design
            </h2>
            <p className="font-body text-lg text-foreground/70 leading-relaxed mb-8 font-light">
              Collaborate directly with our master jewelers to bring your unique vision to life. From sourcing rare gemstones to finalizing the architectural details of your setting, the bespoke process is an intimate journey of creation, resulting in a one-of-a-kind heirloom.
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 font-body text-foreground/80">
                <span className="text-primary text-sm">01.</span> Concept & Sketching
              </li>
              <li className="flex items-center gap-3 font-body text-foreground/80">
                <span className="text-primary text-sm">02.</span> Stone Selection
              </li>
              <li className="flex items-center gap-3 font-body text-foreground/80">
                <span className="text-primary text-sm">03.</span> Casting & Craftsmanship
              </li>
            </ul>

            <Link 
              href="/contact"
              className="inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors"
            >
              Start Your Journey <ArrowRight size={16} />
            </Link>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative aspect-square md:aspect-[4/5] overflow-hidden bg-muted">
              {/* Reusing a previously generated luxury image since we hit the image generation limits */}
              <img 
                src="/images/product-5.png" 
                alt="Bespoke Jewelry Design" 
                className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-[4s] hover:scale-105 hover:grayscale-0"
              />
              <div className="absolute inset-0 border-[16px] border-background/20 mix-blend-overlay pointer-events-none"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
