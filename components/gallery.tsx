'use client'

import { Maximize2, Instagram } from 'lucide-react'

// Utilizing the photorealistic generated images from our earlier runs
const galleryImages = [
  {
    id: 1,
    url: '/images/cta-bg.png',
    title: 'The Atelier',
    subtitle: 'Where magic happens',
  },
  {
    id: 2,
    url: '/images/category-necklace.png',
    title: 'Golden Lace',
    subtitle: 'Intricate detailing',
  },
  {
    id: 3,
    url: '/images/product-9.png',
    title: 'Royal Engagement',
    subtitle: 'Sapphire Collection',
  },
  {
    id: 4,
    url: '/images/product-1.png',
    title: 'Emerald Cut',
    subtitle: 'Flawless clarity',
  },
  {
    id: 5,
    url: '/images/product-11.png',
    title: 'Diamond Cascade',
    subtitle: 'Tennis Bracelet',
  },
]

export function Gallery() {
  return (
    <section className="py-24 bg-background border-t border-border overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="block font-body text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4">
              Visual Diary
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-4 tracking-wide">
              The Luxe Gallery
            </h2>
            <p className="font-body text-lg text-foreground/70 leading-relaxed font-light">
              Glimpses into our world of high jewelry. Hover to explore.
            </p>
          </div>
          <a
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-3 font-body text-sm font-medium text-primary uppercase tracking-[0.15em] hover:text-primary/70 transition-colors group"
          >
            <Instagram className="w-4 h-4" />
            Follow @LuxeJewels
          </a>
        </div>

        {/* Expanding Accordion Layout */}
        <div className="flex flex-col lg:flex-row h-[600px] gap-2 w-full group/gallery">
          {galleryImages.map((image) => (
            <div 
              key={image.id}
              className="relative overflow-hidden cursor-pointer flex-1 transition-all duration-[800ms] ease-out hover:flex-[3] lg:hover:flex-[4] group"
            >
              <img 
                src={image.url} 
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 opacity-60 group-hover:opacity-90" />
              
              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                {/* Vertical Text (Default) */}
                <div className="absolute bottom-8 left-8 transition-opacity duration-500 opacity-100 group-hover:opacity-0 origin-bottom-left -rotate-90 hidden lg:block whitespace-nowrap">
                   <h3 className="font-display text-xl text-white font-medium tracking-wide">
                     {image.title}
                   </h3>
                </div>

                {/* Expanded Content (Hover) */}
                <div className="flex justify-between items-end opacity-0 group-hover:opacity-100 transition-all duration-[600ms] delay-100 translate-y-4 group-hover:translate-y-0 relative z-10 w-full">
                  <div>
                    <span className="block font-body text-xs text-primary uppercase tracking-widest mb-2 font-medium">
                      {image.subtitle}
                    </span>
                    <h3 className="font-display text-3xl text-white font-medium tracking-wide">
                      {image.title}
                    </h3>
                  </div>
                  <button className="bg-white/10 backdrop-blur-md text-white p-3 rounded-full hover:bg-white hover:text-black transition-colors duration-300 border border-white/20 hidden sm:block shrink-0 mb-1 mr-2">
                    <Maximize2 size={20} strokeWidth={1} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <a 
            href="https://instagram.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-sm font-body font-medium uppercase tracking-[0.15em] text-foreground hover:text-primary transition-colors"
          >
            <Instagram size={18} />
            Follow @LuxeJewels
          </a>
        </div>
      </div>
    </section>
  )
}
