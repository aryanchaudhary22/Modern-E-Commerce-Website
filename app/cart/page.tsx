'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { X, ShoppingCart, ArrowRight, Plus, Minus } from 'lucide-react'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()
  const subtotal = getTotalPrice()
  const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 10) : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="border-b border-border/40 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Shopping Cart
              </h1>
              <p className="text-foreground/60">
                {items.length === 0 ? 'Your cart is empty' : `You have ${items.length} item(s) in your cart`}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Cart Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                  <ShoppingCart className="w-12 h-12 text-foreground/40" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Your cart is empty</h2>
              <p className="text-foreground/60 mb-8 max-w-md mx-auto">
                Explore our collection of premium products and add some to your cart to get started.
              </p>
              <Link href="/products">
                <Button className="rounded-lg">
                  Continue Shopping
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-2 space-y-4"
              >
                {items.map((item, index) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl border border-border/40 bg-card hover:border-border/60 transition-all"
                  >
                    {/* Product Image */}
                    <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                      <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <Link href={`/products/${item.product.id}`}>
                          <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-foreground/60 mt-1">
                          ${item.product.price.toFixed(2)} each
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-border rounded-lg bg-muted">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-foreground/60 hover:text-foreground transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 text-sm font-semibold text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-foreground/60 hover:text-foreground transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-foreground/60 hover:text-destructive transition-colors rounded-lg hover:bg-muted"
                      >
                        <X className="w-5 h-5" />
                      </button>
                      <div className="text-right">
                        <p className="text-sm text-foreground/60">Subtotal</p>
                        <p className="text-xl font-bold text-foreground">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Continue Shopping Button */}
                <Link href="/products">
                  <Button variant="outline" className="w-full rounded-lg">
                    Continue Shopping
                  </Button>
                </Link>
              </motion.div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-1"
              >
                <div className="sticky top-24 p-6 rounded-xl border border-border/40 bg-card">
                  <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6 pb-6 border-b border-border/40">
                    <div className="flex justify-between text-foreground/60">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground/60">
                      <span>Shipping</span>
                      <span>
                        {shipping === 0 ? (
                          <span className="text-green-600 font-semibold">Free</span>
                        ) : (
                          `$${shipping.toFixed(2)}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-foreground/60">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      ${total.toFixed(2)}
                    </span>
                  </div>

                  <Link href="/checkout" className="block mb-4">
                    <Button className="w-full rounded-lg font-semibold">
                      Proceed to Checkout
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>

                  <Button
                    variant="outline"
                    className="w-full rounded-lg"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </Button>

                  {/* Shipping Info */}
                  <div className="mt-8 p-4 rounded-lg bg-muted/50">
                    <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wide mb-2">
                      Free Shipping
                    </p>
                    <p className="text-sm text-foreground/60">
                      {shipping === 0
                        ? 'Free shipping is applied to your order!'
                        : `Add $${(100 - subtotal).toFixed(2)} more for free shipping`}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
