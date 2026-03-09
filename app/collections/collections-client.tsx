'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Heart, Eye, Filter } from 'lucide-react'
import { useCart } from '@/components/cart-provider'

const allProducts = [
  { id: 1, name: 'Emerald Elegance Ring', price: '$5,240', category: 'rings', rating: 4.9, reviews: 128, image: '/images/product-1.png' },
  { id: 2, name: 'Golden Lace Necklace', price: '$3,890', category: 'necklaces', rating: 4.8, reviews: 95, image: '/images/product-2.png' },
  { id: 3, name: 'Diamond Bloom Bracelet', price: '$4,150', category: 'bracelets', rating: 4.9, reviews: 112, image: '/images/product-3.png' },
  { id: 4, name: 'Sapphire Dreams Earrings', price: '$2,600', category: 'earrings', rating: 4.7, reviews: 87, image: '/images/product-4.png' },
  { id: 5, name: 'Royal Ruby Ring', price: '$6,500', category: 'rings', rating: 5.0, reviews: 156, image: '/images/product-5.png' },
  { id: 6, name: 'Pearl Essence Necklace', price: '$3,200', category: 'necklaces', rating: 4.8, reviews: 72, image: '/images/product-6.png' },
  { id: 7, name: 'Platinum Rose Bracelet', price: '$5,800', category: 'bracelets', rating: 4.9, reviews: 103, image: '/images/product-7.png' },
  { id: 8, name: 'Diamond Star Earrings', price: '$3,400', category: 'earrings', rating: 4.9, reviews: 94, image: '/images/product-8.png' },
  { id: 9, name: 'Sapphire Engagement Ring', price: '$7,200', category: 'rings', rating: 5.0, reviews: 202, image: '/images/product-9.png' },
  { id: 10, name: 'Gold Heritage Necklace', price: '$4,600', category: 'necklaces', rating: 4.7, reviews: 81, image: '/images/product-10.png' },
  { id: 11, name: 'Diamond Cascade Bracelet', price: '$5,400', category: 'bracelets', rating: 4.8, reviews: 97, image: '/images/product-11.png' },
  { id: 12, name: 'Pearl Garden Earrings', price: '$2,900', category: 'earrings', rating: 4.8, reviews: 76, image: '/images/product-12.png' },
]

const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'rings', name: 'Rings' },
  { id: 'necklaces', name: 'Necklaces' },
  { id: 'bracelets', name: 'Bracelets' },
  { id: 'earrings', name: 'Earrings' },
]

const priceRanges = [
  { id: '0-3000', label: 'Under $3,000' },
  { id: '3000-5000', label: '$3,000 - $5,000' },
  { id: '5000-10000', label: '$5,000 - $10,000' },
  { id: '10000', label: '$10,000+' },
]

export function CollectionsClient() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const { addToCart } = useCart()

  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory
    return categoryMatch
  })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Page Header */}
      <div className="bg-muted border-b border-border pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            Our Collections
          </h1>
          <p className="font-body text-lg text-foreground/70">
            Explore our curated selection of luxury jewellery pieces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-24 space-y-8">
              {/* Category Filter */}
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Category
                </h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left px-3 py-2 rounded transition-colors font-body text-sm ${
                        selectedCategory === cat.id
                          ? 'bg-primary text-primary-foreground font-semibold'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Price Range
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range.id} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        value={range.id}
                        onChange={(e) => setSelectedPrice(e.target.value)}
                        checked={selectedPrice === range.id}
                        className="w-4 h-4 accent-primary"
                      />
                      <span className="font-body text-sm text-foreground">
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6 flex items-center justify-between">
              <p className="font-body text-sm text-foreground/70">
                {filteredProducts.length} products
              </p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded hover:bg-muted transition-colors"
              >
                <Filter size={16} />
                Filters
              </button>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Product Image */}
                  <div className="relative h-64 bg-muted overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500"></div>

                    {/* Hover Actions */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-primary/90 transition-colors transform -translate-y-2 group-hover:translate-y-0 transition-transform">
                        <Eye size={20} />
                      </button>
                      <button className="bg-accent text-accent-foreground p-3 rounded-full hover:bg-accent/90 transition-colors transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        <Heart size={20} />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex text-primary">
                        {'★'.repeat(Math.round(product.rating))}
                      </div>
                      <span className="font-body text-sm text-foreground/60">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Price */}
                    <p className="font-display text-2xl font-bold text-foreground mb-4">
                      {product.price}
                    </p>

                    {/* Add to Cart Button */}
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold py-2 rounded transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
