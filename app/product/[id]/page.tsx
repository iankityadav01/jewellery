'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Heart, Share2, ShoppingBag, Truck, ShieldCheck, Ruler } from 'lucide-react'
import { useCart } from '@/components/cart-provider'

// Mock product data leveraging our new generated images
const products: Record<string, any> = {
  '1': {
    id: 1,
    name: 'Emerald Elegance Ring',
    price: '$5,240',
    rating: 4.9,
    reviews: 128,
    category: 'Rings',
    image: '/images/product-1.png',
    description: 'An architectural masterpiece of light and form. This stunning emerald-cut diamond is set in our signature 18k gold, featuring intricate detailing that represents the absolute pinnacle of high jewelry craftsmanship. Designed for the modern romantic.',
    features: [
      '2.5 Carat Center Emerald-Cut Diamond',
      'Solid 18k Recycled White Gold Band',
      'GIA Certified (Color E, Clarity VVS1)',
      'Complimentary Bespoke Engraving',
      'Lifetime Care & Polishing Included',
    ],
    specifications: {
      Metal: '18k White Gold',
      'Center Stone': 'Emerald-Cut Diamond',
      'Carat Weight': '2.50t',
      Clarity: 'VVS1',
      Color: 'E',
      Origin: 'Ethically Sourced (Botswana)',
    },
  },
}

export default function ProductPage() {
  const params = useParams()
  const productId = params?.id as string
  const product = products[productId] || products['1']
  
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const { addToCart } = useCart()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32 mb-24">
        
        {/* Breadcrumb ... */}
        <div className="flex items-center gap-2 font-body text-xs uppercase tracking-[0.15em] text-foreground/50 mb-12">
          <span>Home</span>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-primary">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left: Product Image */}
          <div className="sticky top-32">
            <div className="relative aspect-[4/5] bg-muted overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105"
              />
            </div>
            {/* Thumbnails placeholder */}
             <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="aspect-square bg-muted opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <img src={product.image} alt="thumbnail 1" className="w-full h-full object-cover" />
                </div>
                 <div className="aspect-square bg-muted opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <img src={product.image} alt="thumbnail 2" className="w-full h-full object-cover grayscale" />
                </div>
                 <div className="aspect-square bg-muted opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <img src={product.image} alt="thumbnail 3" className="w-full h-full object-cover brightness-75" />
                </div>
             </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            
            <div className="mb-8 border-b border-border pb-8">
              <h1 className="font-display text-4xl md:text-5xl font-medium tracking-wide text-foreground mb-4">
                {product.name}
              </h1>
              <p className="font-display text-3xl text-foreground/90">
                {product.price}
              </p>
            </div>

            <div className="mb-10">
              <p className="font-body text-lg text-foreground/70 leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            {/* Form actions */}
            <div className="space-y-8 mb-12">
              <div className="flex justify-between items-center">
                 <label className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-foreground/80">Ring Size</label>
                 <button className="flex items-center gap-2 font-body text-xs uppercase tracking-widest text-foreground/50 hover:text-primary transition-colors">
                    <Ruler size={14}/> Size Guide
                 </button>
              </div>
              <select className="w-full bg-transparent border-b border-border py-4 font-body text-sm focus:outline-none focus:border-primary transition-colors rounded-none appearance-none cursor-pointer">
                <option>Select Size (US)</option>
                <option>Size 5.0</option>
                <option>Size 5.5</option>
                <option>Size 6.0</option>
                <option>Size 6.5</option>
                <option>Size 7.0</option>
              </select>

              <div className="flex gap-4">
                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase py-5 transition-colors flex items-center justify-center gap-3"
                >
                  <ShoppingBag size={18} /> Add to Tote
                </button>
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`w-16 flex items-center justify-center border transition-colors ${isFavorite ? 'border-primary text-primary' : 'border-border text-foreground/50 hover:border-foreground/30 hover:text-foreground'}`}
                >
                  <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} className="transition-all" />
                </button>
              </div>
            </div>

            {/* Accordion / Details */}
            <div className="border-t border-border">
              <div className="py-6 border-b border-border">
                <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-foreground mb-4">The Details</h3>
                <ul className="space-y-3">
                  {product.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start gap-3 font-body text-sm text-foreground/70 font-light">
                      <span className="text-primary/60 text-xs mt-0.5">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="py-6 border-b border-border">
                 <h3 className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-foreground mb-4">Specifications</h3>
                 <div className="grid grid-cols-2 gap-y-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key}>
                      <span className="block font-body text-[10px] uppercase tracking-widest text-foreground/50 mb-1">{key}</span>
                      <span className="font-body text-sm text-foreground/80">{value as string}</span>
                    </div>
                  ))}
                 </div>
              </div>
            </div>

            {/* Trust */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <Truck className="w-5 h-5 text-primary mx-auto" strokeWidth={1.5} />
                <p className="font-body text-[10px] uppercase tracking-widest text-foreground/60">Complimentary<br/>Shipping</p>
              </div>
              <div className="text-center space-y-3">
                <ShieldCheck className="w-5 h-5 text-primary mx-auto" strokeWidth={1.5} />
                <p className="font-body text-[10px] uppercase tracking-widest text-foreground/60">GIA Certified<br/>Diamonds</p>
              </div>
              <div className="text-center space-y-3">
                <Share2 className="w-5 h-5 text-primary mx-auto" strokeWidth={1.5} />
                <p className="font-body text-[10px] uppercase tracking-widest text-foreground/60">Share<br/>Design</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
