'use client'

import { motion } from 'framer-motion'
import { Truck, Check, Info } from 'lucide-react'

interface CODPaymentProps {
  amount?: number
}

export function CODPayment({ amount }: CODPaymentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Illustration */}
      <div className="flex justify-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-12 border border-accent/20"
        >
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Truck className="w-16 h-16 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Pay on Delivery
            </h3>
            <p className="text-sm text-foreground/60">
              Safe and convenient payment option
            </p>
          </div>
        </motion.div>
      </div>

      {/* Details */}
      <div className="space-y-4">
        {/* Amount */}
        {amount && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-lg bg-accent/5 border border-accent/20"
          >
            <p className="text-sm text-foreground/60 mb-1">Amount to Pay on Delivery</p>
            <p className="text-3xl font-bold text-accent">${amount.toFixed(2)}</p>
          </motion.div>
        )}

        {/* How it Works */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border/40">
          <p className="text-sm font-semibold text-foreground mb-4">How it works:</p>
          <div className="space-y-3">
            {[
              { step: 1, text: 'Order confirmed instantly' },
              { step: 2, text: 'Track your delivery in real-time' },
              { step: 3, text: 'Receive your package' },
              { step: 4, text: 'Pay the delivery agent' },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: item.step * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-accent">{item.step}</span>
                </div>
                <p className="text-sm text-foreground/70 pt-0.5">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Benefits:</p>
          <div className="space-y-2">
            {[
              'No payment risk - pay only when you receive',
              'Easy refunds if product is damaged',
              'No extra charges or hidden fees',
              'Direct transaction with delivery agent',
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2 text-sm text-foreground/70"
              >
                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30 flex gap-3">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 dark:text-blue-300">
            Our delivery partners are trained professionals. You can pay via cash, card, or UPI directly to them.
          </p>
        </div>

        {/* Note */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border/40">
          <p className="text-xs text-foreground/60">
            💳 Select Cash on Delivery and we'll arrange for the payment at your doorstep. No prepayment required!
          </p>
        </div>
      </div>
    </motion.div>
  )
}
