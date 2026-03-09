'use client'

import Link from 'next/link'
import { Gem, Sparkles, Heart, Crown } from 'lucide-react'

const categories = [
  {
    id: 1,
    name: 'Engagement Rings',
    description: 'Exquisite diamond and gemstone rings',
    icon: Crown,
    href: '/collections/engagement-rings',
    color: 'from-primary/20 to-accent/20',
  },
  {
    id: 2,
    name: 'Necklaces',
    description: 'Elegant pendant and chain necklaces',
    icon: Gem,
    href: '/collections/necklaces',
    color: 'from-accent/20 to-primary/20',
  },
  {
    id: 3,
    name: 'Bracelets',
    description: 'Stunning bracelets and bangles',
    icon: Sparkles,
    href: '/collections/bracelets',
    color: 'from-primary/10 to-accent/10',
  },
  {
    id: 4,
    name: 'Earrings',
    description: 'Timeless earring collections',
    icon: Heart,
    href: '/collections/earrings',
    color: 'from-accent/10 to-primary/10',
  },
]

export function Categories() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Collections
          </h2>
          <p className="font-body text-lg text-foreground/70 max-w-2xl mx-auto">
            Browse our curated selection of luxury jewellery pieces, each crafted to perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.id} href={category.href}>
                <div className="group h-full bg-card/40 backdrop-blur-sm rounded-none p-10 border border-border hover:border-primary/60 transition-all duration-500 cursor-pointer hover:-translate-y-2">
                  <div className={`w-14 h-14 bg-muted/50 rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="font-display text-2xl font-medium text-foreground mb-3 tracking-wide">
                    {category.name}
                  </h3>
                  <p className="font-body text-sm text-foreground/70 leading-relaxed mb-6">
                    {category.description}
                  </p>
                  
                  <div className="mt-auto flex items-center text-primary font-body text-xs tracking-[0.15em] uppercase group-hover:tracking-[0.2em] transition-all duration-500">
                    Explore →
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
