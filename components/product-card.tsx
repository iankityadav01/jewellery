'use client'

import Link from 'next/link'
import { Heart, Eye } from 'lucide-react'
import { Product } from '@/lib/types'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  showBadge?: boolean
}

export function ProductCard({ product, showBadge = true }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full">
        {/* Product Image */}
        <div className="relative h-64 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl"></div>
          </div>

          {/* Badges */}
          {showBadge && (
            <div className="absolute top-4 right-4 space-y-2">
              {product.isNew && (
                <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  New
                </div>
              )}
              {discount > 0 && (
                <div className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  -{discount}%
                </div>
              )}
            </div>
          )}

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
            <button 
              className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-primary/90 transition-colors transform -translate-y-2 group-hover:translate-y-0 transition-transform"
              onClick={(e) => e.preventDefault()}
            >
              <Eye size={20} />
            </button>
            <button 
              className="bg-accent text-accent-foreground p-3 rounded-full hover:bg-accent/90 transition-colors transform translate-y-2 group-hover:translate-y-0 transition-transform"
              onClick={(e) => {
                e.preventDefault()
                setIsFavorite(!isFavorite)
              }}
            >
              <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex text-primary text-sm">
              {'★'.repeat(Math.round(product.rating))}
            </div>
            <span className="font-body text-xs text-foreground/60">
              ({product.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <p className="font-display text-2xl font-bold text-foreground">
              ${product.price.toLocaleString()}
            </p>
            {product.originalPrice && (
              <p className="font-body text-sm text-foreground/50 line-through">
                ${product.originalPrice.toLocaleString()}
              </p>
            )}
          </div>

          {/* Stock Status */}
          <p className="font-body text-xs font-semibold mb-4">
            <span className={product.inStock ? 'text-green-600' : 'text-destructive'}>
              {product.inStock ? '✓ In Stock' : 'Out of Stock'}
            </span>
          </p>

          {/* Add to Cart Button */}
          <button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold py-2 rounded transition-colors"
            onClick={(e) => e.preventDefault()}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  )
}
