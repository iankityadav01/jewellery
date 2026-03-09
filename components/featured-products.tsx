'use client'

import Link from 'next/link'
import { Heart, Eye, ArrowRight } from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Emerald Elegance Ring',
    price: '$5,240',
    image: '/images/category-ring.png',
    rating: 4.9,
    reviews: 128,
  },
  {
    id: 2,
    name: 'Golden Lace Necklace',
    price: '$3,890',
    image: '/images/category-necklace.png',
    rating: 4.8,
    reviews: 95,
  },
  {
    id: 3,
    name: 'Diamond Bloom Bracelet',
    price: '$4,150',
    image: '/images/category-bracelet.png',
    rating: 4.9,
    reviews: 112,
  },
  {
    id: 4,
    name: 'Sapphire Dreams Earrings',
    price: '$2,600',
    image: '/images/category-earrings.png',
    rating: 4.7,
    reviews: 87,
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-4 tracking-wide">
              Featured Pieces
            </h2>
            <p className="font-body text-lg text-foreground/70 leading-relaxed">
              Handpicked selections from our premium collection, showcasing the pinnacle of our master craftsmen's work.
            </p>
          </div>
          <Link 
            href="/collections"
            className="hidden md:flex items-center gap-2 font-body text-sm font-medium text-primary uppercase tracking-[0.15em] hover:text-primary/70 transition-colors group"
          >
            View Entire Collection
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id}
              className="group flex flex-col cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-muted">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                />
                
                {/* Overlay Elements */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Quick Actions */}
                <div className="absolute bottom-6 inset-x-0 flex justify-center gap-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="bg-white/10 backdrop-blur-md text-white p-3 hover:bg-white hover:text-black transition-colors duration-300">
                    <Eye size={18} strokeWidth={1.5} />
                  </button>
                  <button className="bg-white/10 backdrop-blur-md text-white p-3 hover:bg-white hover:text-black transition-colors duration-300">
                    <Heart size={18} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col flex-grow text-center">
                <h3 className="font-display text-xl text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                  {product.name}
                </h3>
                <p className="font-body text-lg text-foreground/80 tracking-wide mt-auto">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link 
            href="/collections"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-primary uppercase tracking-[0.15em] hover:text-primary/70 transition-colors"
          >
            View Entire Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
