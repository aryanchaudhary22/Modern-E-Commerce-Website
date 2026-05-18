'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { usePayment } from '@/lib/payment-context'
import { CheckCircle, Truck, Clock, Mail, MapPin, ArrowRight, Download } from 'lucide-react'

export default function OrderSuccessPage() {
  const params = useParams()
  const orderId = params.orderId as string
  const { getOrder } = usePayment()
  const order = getOrder(orderId)

  if (!order) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Order Not Found</h1>
            <Link href="/products">
              <Button className="rounded-lg">Continue Shopping</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const orderDate = new Date(order.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const estimatedDelivery = new Date(new Date(order.date).getTime() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Success Header */}
        <section className="relative overflow-hidden bg-gradient-to-b from-green-50 dark:from-green-950/20 to-background py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="flex justify-center mb-6"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-950/40 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Order Confirmed!
              </h1>
              <p className="text-lg text-foreground/60 mb-8">
                Thank you for your order. We&apos;ll send you an email confirmation shortly.
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="inline-block"
              >
                <div className="p-6 rounded-xl border border-border/40 bg-card">
                  <p className="text-sm text-foreground/60 mb-2">Order Number</p>
                  <p className="text-2xl font-mono font-bold text-primary">{order.id}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Order Details */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Order Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="p-6 rounded-xl border border-border/40 bg-card">
                <h2 className="text-lg font-semibold text-foreground mb-4">Order Information</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/60">Order Date</p>
                    <p className="font-semibold text-foreground">{orderDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Payment Method</p>
                    <p className="font-semibold text-foreground capitalize">{order.paymentMethod}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Order Status</p>
                    <p className="font-semibold text-foreground capitalize text-green-600">
                      Processing
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl border border-border/40 bg-card">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Shipping Address
                </h2>
                <div className="text-sm text-foreground/70 space-y-1">
                  <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                  <p>{order.shippingAddress.street}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                  <p>{order.shippingAddress.country}</p>
                  <p className="pt-2 font-semibold text-foreground">{order.shippingAddress.phone}</p>
                </div>
              </div>
            </motion.div>

            {/* Tracking & Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="p-6 rounded-xl border border-border/40 bg-card">
                <h2 className="text-lg font-semibold text-foreground mb-6">Estimated Delivery</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-950/40 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Order Confirmed</p>
                      <p className="text-sm text-foreground/60">{orderDate}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Processing</p>
                      <p className="text-sm text-foreground/60">1-2 business days</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <Truck className="w-6 h-6 text-foreground/40" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Shipped</p>
                      <p className="text-sm text-foreground/60">Coming soon</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-foreground/40" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Delivered</p>
                      <p className="text-sm text-foreground/60">By {estimatedDelivery}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900/30 bg-blue-50 dark:bg-blue-950/20 flex gap-3">
                <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-blue-900 dark:text-blue-300 mb-1">Confirmation Email Sent</p>
                  <p className="text-blue-800 dark:text-blue-400">
                    A detailed receipt has been sent to {order.billingAddress.email}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Order Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl border border-border/40 bg-card mb-16"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex justify-between items-center pb-4 border-b border-border/40 last:border-b-0"
                >
                  <div>
                    <p className="font-semibold text-foreground">{item.product.name}</p>
                    <p className="text-sm text-foreground/60">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-foreground">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Total */}
            <div className="mt-6 pt-6 border-t border-border/40 space-y-2">
              <div className="flex justify-between text-foreground/70">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-foreground/70">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? 'Free' : `$${order.shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-foreground/70">
                <span>Tax</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-border/40 font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-2xl text-primary">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/orders" className="flex-1">
              <Button className="w-full rounded-lg" variant="outline">
                View All Orders
              </Button>
            </Link>
            <Link href="/products" className="flex-1">
              <Button className="w-full rounded-lg">
                Continue Shopping
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
