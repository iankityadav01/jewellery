'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from './ui/button'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-105"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      />
      <div className="absolute inset-0 bg-black/60 dark:bg-black/70 backdrop-blur-[2px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-white mb-6 leading-tight tracking-wide animate-fadeInDown">
          Timeless Elegance
        </h1>
        <p className="text-xl md:text-3xl text-primary mb-8 font-display font-light uppercase tracking-[0.2em] animate-fadeInUp">
          Discover Luxury Redefined
        </p>
        <p className="font-body text-base md:text-lg text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          Crafted with precision and passion, our collection celebrates the artistry of fine jewellery. Each piece tells a story of elegance and excellence.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <Link href="/collections">
            <Button className="bg-primary/90 hover:bg-primary text-primary-foreground font-body font-medium px-10 py-7 text-sm tracking-[0.1em] uppercase rounded-none transition-all duration-300 group">
              Explore Collections
              <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:border-white font-body font-medium px-10 py-7 text-sm tracking-[0.1em] uppercase rounded-none transition-all duration-300 backdrop-blur-sm">
              Book Appointment
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
