import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Diamond, ShieldCheck, Leaf } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-muted">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* Replacing unsplash with existing generated asset */}
           <img 
            src="/images/cta-bg.png" 
            alt="Background" 
            className="w-full h-full object-cover blur-sm"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-medium text-foreground mb-6 tracking-wide drop-shadow-lg">
            Our Heritage
          </h1>
          <div className="h-px w-24 bg-primary mx-auto mb-8"></div>
          <p className="font-body text-xl text-foreground font-medium drop-shadow-md leading-relaxed">
            Crafting timeless elegance and preserving the mastery of fine jewelry since 1995.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[3/4] overflow-hidden group border border-border bg-muted">
              {/* Replacing unsplash with existing generated asset */}
              <img 
                src="/images/product-10.png" 
                alt="Master jeweler craft" 
                className="w-full h-full object-cover grayscale transition-transform duration-[3s] group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <div>
              <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                The Artisans
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-8 tracking-wide">
                A Legacy of Excellence
              </h2>
              <p className="font-body text-lg text-foreground/70 leading-relaxed mb-6 font-light">
                What began as a small atelier has evolved into a globally recognized house of luxury. At Luxe Jewels, we believe that true beauty lies in the meticulous details and unseen moments of craftsmanship.
              </p>
              <p className="font-body text-lg text-foreground/70 leading-relaxed mb-10 font-light">
                Our master craftsmen bring decades of experience to their benches, working only with ethically sourced, highest-grade diamonds and precious metals. Each piece is a testament to their dedication to perfection and a bridge between history and modern elegance.
              </p>
              
              <div className="grid grid-cols-2 gap-8 border-t border-border pt-10">
                <div>
                  <h4 className="font-display text-3xl text-primary mb-2">25+</h4>
                  <p className="font-body text-sm text-foreground/60 uppercase tracking-widest">Years of Craft</p>
                </div>
                <div>
                  <h4 className="font-display text-3xl text-primary mb-2">10k+</h4>
                  <p className="font-body text-sm text-foreground/60 uppercase tracking-widest">Bespoke Pieces</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-medium text-foreground tracking-wide">Our Core Pillars</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="p-8">
              <Diamond className="w-10 h-10 text-primary mx-auto mb-6" strokeWidth={1} />
              <h3 className="font-display text-2xl font-medium mb-4">Master Craftsmanship</h3>
              <p className="font-body text-foreground/70 font-light leading-relaxed">
                Every facet is considered, every prong meticulously secured. Our dedication to the physical art of jewelry-making ensures heirlooms that outlast generations.
              </p>
            </div>
            <div className="p-8">
              <ShieldCheck className="w-10 h-10 text-primary mx-auto mb-6" strokeWidth={1} />
              <h3 className="font-display text-2xl font-medium mb-4">Conflict-Free Origin</h3>
              <p className="font-body text-foreground/70 font-light leading-relaxed">
                We trace our diamonds back to their source, adhering strictly to the Kimberley Process and partnering only with transparent, conflict-free mines.
              </p>
            </div>
            <div className="p-8">
              <Leaf className="w-10 h-10 text-primary mx-auto mb-6" strokeWidth={1} />
              <h3 className="font-display text-2xl font-medium mb-4">Sustainable Luxury</h3>
              <p className="font-body text-foreground/70 font-light leading-relaxed">
                True luxury shouldn&apos;t cost the earth. We utilize 100% recycled 18k solid gold and platinum to minimize the need for newly extracted metals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Boutique Section */}
      <section className="relative h-[600px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1573408301145-b98c5bd7f6ab?auto=format&fit=crop&w=1920&q=80" 
            alt="Flagship Boutique" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 text-white">
            Visit Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-white mb-6 tracking-wide drop-shadow-md">
            The Flagship Boutique
          </h2>
          <p className="font-body text-lg text-white/90 leading-relaxed mb-10 font-light drop-shadow-md">
            Experience the brilliance of our collections in person at our Paris flagship. Enjoy a private consultation with our diamond experts in an intimate, secure setting.
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-primary hover:bg-white text-primary-foreground hover:text-black font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors"
          >
            Book an Appointment
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
