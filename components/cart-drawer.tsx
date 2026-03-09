'use client'

import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from './cart-provider'
import Link from 'next/link'

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart()

  return (
    <Transition.Root show={isCartOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={setIsCartOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500 sm:duration-700"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500 sm:duration-700"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col bg-background border-l border-border shadow-2xl">
                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="font-display text-2xl font-medium text-foreground tracking-wide">
                          Your Tote
                        </Dialog.Title>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="relative -m-2 p-2 text-foreground/50 hover:text-foreground transition-colors"
                            onClick={() => setIsCartOpen(false)}
                          >
                            <span className="absolute -inset-0.5" />
                            <span className="sr-only">Close panel</span>
                            <X className="h-6 w-6" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-8">
                        {items.length === 0 ? (
                          <div className="flex flex-col items-center justify-center h-64 text-center">
                            <ShoppingBag className="w-12 h-12 text-muted-foreground mb-4" strokeWidth={1} />
                            <p className="font-body text-foreground/70 uppercase tracking-widest text-sm">Your tote is empty</p>
                          </div>
                        ) : (
                          <div className="flow-root">
                            <ul role="list" className="-my-6 divide-y divide-border">
                              {items.map((item) => (
                                <li key={item.id} className="flex py-6">
                                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                                    <img
                                      src={item.image}
                                      alt={item.name}
                                      className="h-full w-full object-cover object-center"
                                    />
                                  </div>

                                  <div className="ml-4 flex flex-1 flex-col">
                                    <div>
                                      <div className="flex justify-between font-display text-base font-medium text-foreground">
                                        <h3>{item.name}</h3>
                                        <p className="ml-4">{item.price}</p>
                                      </div>
                                      <p className="mt-1 font-body text-xs uppercase tracking-widest text-foreground/50">
                                        {item.category || 'Jewelry'}
                                      </p>
                                    </div>
                                    <div className="flex flex-1 items-end justify-between text-sm">
                                      <div className="flex items-center border border-border rounded">
                                        <button 
                                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                          className="p-1 text-foreground/70 hover:text-foreground transition-colors"
                                        >
                                          <Minus size={14} />
                                        </button>
                                        <span className="font-body px-2 w-8 text-center">{item.quantity}</span>
                                        <button 
                                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                          className="p-1 text-foreground/70 hover:text-foreground transition-colors"
                                        >
                                          <Plus size={14} />
                                        </button>
                                      </div>

                                      <div className="flex">
                                        <button
                                          type="button"
                                          onClick={() => removeFromCart(item.id)}
                                          className="font-body text-xs uppercase tracking-[0.1em] text-primary hover:text-primary/70 transition-colors"
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {items.length > 0 && (
                      <div className="border-t border-border px-4 py-6 sm:px-6">
                        <div className="flex justify-between font-display text-2xl font-medium text-foreground mb-4">
                          <p>Subtotal</p>
                          <p>${cartTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                        <p className="font-body mt-0.5 text-sm text-foreground/50 font-light mb-6">
                          Shipping and taxes calculated at checkout.
                        </p>
                        <div className="mt-6">
                          <Link
                            href="/checkout"
                            onClick={() => setIsCartOpen(false)}
                            className="flex items-center justify-center w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-medium text-sm tracking-[0.1em] uppercase px-8 py-4 transition-colors"
                          >
                            Checkout
                          </Link>
                        </div>
                        <div className="mt-6 flex justify-center text-center text-sm text-foreground/50">
                          <p>
                            or{' '}
                            <button
                              type="button"
                              className="font-body font-medium text-primary hover:text-primary/70 uppercase tracking-widest text-xs transition-colors"
                              onClick={() => setIsCartOpen(false)}
                            >
                              Continue Shopping
                              <span aria-hidden="true"> &rarr;</span>
                            </button>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  )
}
