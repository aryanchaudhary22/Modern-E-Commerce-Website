'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { usePayment } from '@/lib/payment-context'
import { Package, Search, ArrowRight, Calendar, MapPin, DollarSign } from 'lucide-react'

export default function OrdersPage() {
  const { orders } = usePayment()
  const [searchEmail, setSearchEmail] = useState('')
  const [filteredOrders, setFilteredOrders] = useState(orders)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value
    setSearchEmail(email)
    
    if (email.trim() === '') {
      setFilteredOrders(orders)
    } else {
      setFilteredOrders(orders.filter(order => 
        order.billingAddress.email.toLowerCase().includes(email.toLowerCase()) ||
        order.id.includes(email)
      ))
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-100 dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-300'
      case 'shipped':
        return 'bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300'
      case 'delivered':
        return 'bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-300'
      default:
        return 'bg-gray-100 dark:bg-gray-950/30 text-gray-800 dark:text-gray-300'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return '📦'
      case 'shipped':
        return '🚚'
      case 'delivered':
        return '✅'
      default:
        return '⏳'
    }
  }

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
                Order History
              </h1>
              <p className="text-foreground/60">
                Track and manage all your orders
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                  <Package className="w-12 h-12 text-foreground/40" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">No orders yet</h2>
              <p className="text-foreground/60 mb-8 max-w-md mx-auto">
                You haven&apos;t placed any orders yet. Start shopping to see your orders here.
              </p>
              <Link href="/products">
                <Button className="rounded-lg">
                  Start Shopping
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-8">
              {/* Search */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/40" />
                  <Input
                    placeholder="Search by order ID or email..."
                    value={searchEmail}
                    onChange={handleSearch}
                    className="pl-10 rounded-lg"
                  />
                </div>
              </motion.div>

              {/* Orders List */}
              {filteredOrders.length > 0 ? (
                <motion.div
                  layout
                  className="space-y-4"
                >
                  {filteredOrders.map((order, index) => {
                    const orderDate = new Date(order.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })

                    return (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="rounded-xl border border-border/40 bg-card hover:border-border/60 transition-all overflow-hidden group"
                      >
                        <Link href={`/order/success/${order.id}`}>
                          <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
                              {/* Order ID */}
                              <div>
                                <p className="text-sm text-foreground/60 mb-1">Order ID</p>
                                <p className="font-mono font-semibold text-foreground text-sm">
                                  {order.id}
                                </p>
                              </div>

                              {/* Order Date */}
                              <div className="flex items-start gap-2">
                                <Calendar className="w-4 h-4 text-foreground/40 mt-1 flex-shrink-0" />
                                <div>
                                  <p className="text-sm text-foreground/60 mb-1">Order Date</p>
                                  <p className="font-semibold text-foreground">{orderDate}</p>
                                </div>
                              </div>

                              {/* Amount */}
                              <div className="flex items-start gap-2">
                                <DollarSign className="w-4 h-4 text-foreground/40 mt-1 flex-shrink-0" />
                                <div>
                                  <p className="text-sm text-foreground/60 mb-1">Total</p>
                                  <p className="font-semibold text-foreground text-lg text-primary">
                                    ${order.total.toFixed(2)}
                                  </p>
                                </div>
                              </div>

                              {/* Status */}
                              <div>
                                <p className="text-sm text-foreground/60 mb-1">Status</p>
                                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                  <span>{getStatusIcon(order.status)}</span>
                                  <span className="capitalize">{order.status}</span>
                                </span>
                              </div>
                            </div>

                            {/* Items Summary */}
                            <div className="pt-4 border-t border-border/40">
                              <p className="text-sm text-foreground/60 mb-2">
                                {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {order.items.slice(0, 3).map((item) => (
                                  <span
                                    key={item.product.id}
                                    className="text-xs px-2 py-1 rounded bg-muted text-foreground/70"
                                  >
                                    {item.product.name.substring(0, 15)}... ({item.quantity}x)
                                  </span>
                                ))}
                                {order.items.length > 3 && (
                                  <span className="text-xs px-2 py-1 rounded bg-muted text-foreground/70">
                                    +{order.items.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Delivery Address */}
                            <div className="mt-4 pt-4 border-t border-border/40 flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-foreground/40 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="text-sm text-foreground/60">Delivery to</p>
                                <p className="text-sm text-foreground">
                                  {order.shippingAddress.city}, {order.shippingAddress.state}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Hover Effect */}
                          <div className="hidden group-hover:flex absolute top-0 right-0 items-center justify-center h-full w-full bg-black/0 group-hover:bg-black/5 transition-colors">
                            <ArrowRight className="w-5 h-5 text-foreground/60" />
                          </div>
                        </Link>
                      </motion.div>
                    )
                  })}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <p className="text-foreground/60 mb-4">
                    No orders found matching &quot;{searchEmail}&quot;
                  </p>
                  <Button
                    variant="outline"
                    className="rounded-lg"
                    onClick={() => setSearchEmail('')}
                  >
                    Clear Search
                  </Button>
                </motion.div>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
