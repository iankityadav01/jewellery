'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { useCart } from '@/components/cart-provider'
import Link from 'next/link'
import { Check, ChevronRight, Lock } from 'lucide-react'

export default function CheckoutPage() {
  const { items, cartTotal, cartCount } = useCart()
  const [step, setStep] = useState<1 | 2 | 3>(1) // 1: Shipping, 2: Payment, 3: Review

  const shippingCost = 0 // Complimentary shipping
  const taxRate = 0.08 // 8% placeholder tax
  const tax = cartTotal * taxRate
  const finalTotal = cartTotal + shippingCost + tax

  if (cartCount === 0) {
    return (
      <main className="min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center pt-32 pb-24 text-center px-4">
          <h1 className="font-display text-4xl mb-6">Your Tote is Empty</h1>
          <p className="font-body text-foreground/70 mb-10 max-w-md">
            Looks like you haven&apos;t added any luxury pieces to your tote yet. Explore our collections to find your next heirloom.
          </p>
          <Link 
            href="/collections"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors"
          >
            Discover Collections
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32 mb-24">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            
            {/* Breadcrumb Steps */}
            <div className="flex items-center gap-2 font-body text-xs uppercase tracking-[0.1em] mb-12 border-b border-border pb-6">
              <button 
                onClick={() => setStep(1)} 
                className={`flex items-center gap-2 transition-colors ${step >= 1 ? 'text-primary' : 'text-foreground/40 hover:text-foreground/70'}`}
              >
                {step > 1 ? <Check size={14} /> : '01'} Shipping
              </button>
              <ChevronRight size={14} className="text-foreground/30 mx-2" />
              <button 
                onClick={() => step >= 2 && setStep(2)} 
                className={`flex items-center gap-2 transition-colors ${step >= 2 ? 'text-primary' : 'text-foreground/40 ${step >= 1 ? "hover:text-foreground/70" : "cursor-not-allowed"}'}`}
                disabled={step < 1}
              >
                {step > 2 ? <Check size={14} /> : '02'} Payment
              </button>
              <ChevronRight size={14} className="text-foreground/30 mx-2" />
              <button 
                 onClick={() => step === 3 && setStep(3)} 
                 className={`flex items-center gap-2 transition-colors ${step === 3 ? 'text-primary' : 'text-foreground/40 cursor-not-allowed'}`}
                 disabled={step < 3}
              >
                03 Review
              </button>
            </div>

            <div className="space-y-12">
              {/* Shipping Step */}
              <div className={`transition-opacity duration-500 ${step === 1 ? 'opacity-100' : 'hidden'}`}>
                <h2 className="font-display text-3xl font-medium mb-8">Shipping Information</h2>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">First Name</label>
                      <input type="text" required className="w-full bg-transparent border border-border px-4 py-3font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Last Name</label>
                      <input type="text" required className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Email Address</label>
                    <input type="email" required className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Street Address</label>
                    <input type="text" required className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">City</label>
                      <input type="text" required className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Postal Code</label>
                      <input type="text" required className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Country</label>
                    <select required className="w-full bg-transparent border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer">
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="EU">European Union</option>
                    </select>
                  </div>
                  <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors mt-8">
                    Continue to Payment
                  </button>
                </form>
              </div>

               {/* Payment Step */}
               <div className={`transition-opacity duration-500 ${step === 2 ? 'opacity-100' : 'hidden'}`}>
                <div className="flex justify-between items-center mb-8">
                    <h2 className="font-display text-3xl font-medium">Payment Method</h2>
                    <span className="flex items-center gap-2 text-foreground/50 text-xs font-body tracking-[0.1em] uppercase"><Lock size={12}/> Secure Checkout</span>
                </div>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                   {/* Credit Card placeholder */}
                   <div className="border border-primary bg-primary/5 p-6 rounded relative">
                        <div className="absolute top-6 right-6 flex gap-2">
                           <div className="w-8 h-5 bg-foreground/10 rounded-sm"></div>
                           <div className="w-8 h-5 bg-foreground/10 rounded-sm"></div>
                        </div>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" name="payment" defaultChecked className="w-4 h-4 accent-primary" />
                            <span className="font-body text-sm uppercase tracking-[0.1em] font-medium">Credit Card</span>
                        </label>
                        
                        <div className="mt-8 space-y-4">
                            <div>
                                <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Card Number</label>
                                <input type="text" placeholder="0000 0000 0000 0000" required className="w-full bg-background border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Expiry Date</label>
                                <input type="text" placeholder="MM/YY" required className="w-full bg-background border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                                </div>
                                <div>
                                <label className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/70 mb-2">Security Code</label>
                                <input type="text" placeholder="CVC" required className="w-full bg-background border border-border px-4 py-3 font-body text-sm focus:outline-none focus:border-primary transition-colors" />
                                </div>
                            </div>
                        </div>
                   </div>

                    {/* PayPal alternative placeholder */}
                    <div className="border border-border p-6 rounded hover:border-primary/50 transition-colors cursor-pointer">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="radio" name="payment" className="w-4 h-4 accent-primary" />
                            <span className="font-body text-sm uppercase tracking-[0.1em] font-medium">PayPal</span>
                        </label>
                    </div>

                  <div className="flex gap-4 mt-8">
                    <button type="button" onClick={() => setStep(1)} className="px-8 border border-border hover:bg-muted font-body font-medium text-sm tracking-[0.1em] uppercase transition-colors">
                      Back
                    </button>
                    <button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors">
                      Review Order
                    </button>
                  </div>
                </form>
              </div>

               {/* Review Step */}
               <div className={`transition-opacity duration-500 ${step === 3 ? 'opacity-100' : 'hidden'}`}>
                <h2 className="font-display text-3xl font-medium mb-8">Review Order</h2>
                <div className="bg-muted p-8 space-y-6">
                    <p className="font-body text-foreground/70 font-light leading-relaxed">
                        Please confirm your details and total amount. Once placed, our artisans will begin preparing your order.
                    </p>
                    <div className="border-t border-border pt-6 grid grid-cols-2 gap-8 text-sm">
                        <div>
                            <span className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/50 mb-2">Shipping To</span>
                            <p className="font-body text-foreground/80">John Doe<br/>123 Luxury Avenue<br/>New York, NY 10001<br/>United States</p>
                        </div>
                        <div>
                            <span className="block font-body text-xs uppercase tracking-[0.1em] text-foreground/50 mb-2">Payment</span>
                            <p className="font-body text-foreground/80">Credit Card ending in 4242</p>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 mt-8">
                    <button type="button" onClick={() => setStep(2)} className="px-8 border border-border hover:bg-muted font-body font-medium text-sm tracking-[0.1em] uppercase transition-colors">
                      Back
                    </button>
                    <button onClick={() => alert('Order Placed Successfully! (Simulation complete)')} className="flex-1 bg-foreground hover:bg-foreground/90 text-background font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors shadow-xl">
                      Place Order · ${finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 relative">
             <div className="sticky top-32 bg-muted/50 border border-border p-8">
                <h3 className="font-display text-2xl font-medium mb-6">Order Summary</h3>
                
                <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-24 bg-muted border border-border flex-shrink-0">
                         <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col flex-1 justify-center">
                         <div className="flex justify-between font-display font-medium text-base mb-1">
                            <h4>{item.name}</h4>
                            <p>{item.price}</p>
                         </div>
                         <p className="font-body text-xs text-foreground/50 uppercase tracking-widest">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border space-y-4 py-6 font-body text-sm font-light uppercase tracking-widest text-foreground/60">
                   <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-foreground tracking-normal font-medium">${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                   </div>
                   <div className="flex justify-between">
                      <span>Shipping</span>
                      <span className="text-foreground tracking-normal font-medium">Complimentary</span>
                   </div>
                   <div className="flex justify-between">
                      <span>Estimated Tax</span>
                      <span className="text-foreground tracking-normal font-medium">${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                   </div>
                </div>

                <div className="border-t border-primary/20 pt-6">
                   <div className="flex justify-between items-end font-display">
                      <span className="text-xl">Total</span>
                      <span className="text-3xl">${finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
      
      <Footer />
    </main>
  )
}
