'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const highlights = [
  {
    id: 1,
    title: 'The Art of Diamond Cutting: A Masterclass',
    image: 'https://images.unsplash.com/photo-1620601550596-fddde4913c1c?auto=format&fit=crop&w=800&q=80',
    category: 'Craftsmanship'
  },
  {
    id: 2,
    title: 'Bridal Trends for the Modern Romantic',
    image: '/images/cta-bg.png',
    category: 'Editorial'
  }
]

export function JournalSection() {
  return (
    <section className="py-24 bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-4 tracking-wide">
              The Maison Journal
            </h2>
            <p className="font-body text-lg text-foreground/70 leading-relaxed">
              Stories from our ateliers, editorial style guides, and insights into the world of high jewelry.
            </p>
          </div>
          <Link 
            href="/journal"
            className="hidden md:flex items-center gap-2 font-body text-sm font-medium text-primary uppercase tracking-[0.15em] hover:text-primary/70 transition-colors group"
          >
            Read All Stories
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {highlights.map((item) => (
            <Link key={item.id} href="/journal" className="group">
              <div className="relative aspect-[16/10] overflow-hidden mb-8 bg-muted">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105"
                  style={item.image.includes('cta-bg') ? { filter: 'brightness(0.6)' } : {}}
                />
              </div>
              <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-3">
                {item.category}
              </p>
              <h3 className="font-display text-3xl font-medium text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-12 md:hidden">
            <Link 
              href="/journal"
              className="inline-flex items-center gap-2 font-body text-sm font-medium text-primary uppercase tracking-[0.15em] hover:text-primary/70 transition-colors"
            >
              Read All Stories <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
      </div>
    </section>
  )
}
