'use client'

import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react'

export default function CartPage() {
  const cartItems = []
  const subtotal = 0
  const shipping = 0
  const tax = 0
  const total = 0

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
        <h1 className="font-display text-5xl font-bold text-foreground mb-12">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingCart className="w-20 h-20 text-foreground/20 mx-auto mb-6" />
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Your cart is empty
            </h2>
            <p className="font-body text-lg text-foreground/70 mb-8">
              Start adding your favorite pieces to your cart
            </p>
            <Link href="/collections">
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold rounded transition-colors group">
                Continue Shopping
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="md:col-span-2 space-y-4">
              {cartItems.map((item: any) => (
                <div key={item.id} className="bg-card rounded-lg border border-border p-6 flex gap-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded flex-shrink-0"></div>
                  <div className="flex-grow">
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      {item.name}
                    </h3>
                    <p className="font-body text-foreground/70">{item.price}</p>
                  </div>
                  <button className="text-destructive hover:text-destructive/80 transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-card rounded-lg border border-border p-8 h-fit">
              <h3 className="font-display text-xl font-bold text-foreground mb-6">
                Order Summary
              </h3>
              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between font-body">
                  <span className="text-foreground/70">Subtotal</span>
                  <span className="font-semibold text-foreground">${subtotal}</span>
                </div>
                <div className="flex justify-between font-body">
                  <span className="text-foreground/70">Shipping</span>
                  <span className="font-semibold text-foreground">${shipping}</span>
                </div>
                <div className="flex justify-between font-body">
                  <span className="text-foreground/70">Tax</span>
                  <span className="font-semibold text-foreground">${tax}</span>
                </div>
              </div>
              <div className="flex justify-between mb-8">
                <span className="font-display font-bold text-lg text-foreground">Total</span>
                <span className="font-display font-bold text-2xl text-primary">${total}</span>
              </div>
              <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold py-4 rounded transition-colors mb-3">
                Proceed to Checkout
              </button>
              <Link href="/collections">
                <button className="w-full border-2 border-border hover:border-primary text-foreground hover:text-primary font-body font-semibold py-4 rounded transition-colors">
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
