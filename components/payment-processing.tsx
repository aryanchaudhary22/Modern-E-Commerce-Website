'use client'

import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'

interface PaymentProcessingProps {
  paymentMethod?: string
  amount?: number
  isProcessing?: boolean
}

export function PaymentProcessing({ paymentMethod = 'Card', amount, isProcessing = false }: PaymentProcessingProps) {
  const steps = [
    { name: 'Verifying Details', icon: '📋' },
    { name: 'Processing Payment', icon: '💳' },
    { name: 'Confirming Transaction', icon: '✓' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 bg-black/50 backdrop-blur flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-background rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4"
          >
            <Zap className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Processing Payment</h2>
          <p className="text-foreground/60">{paymentMethod} Payment</p>
        </div>

        {/* Amount */}
        {amount && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8 p-4 rounded-lg bg-muted/50 border border-border/40"
          >
            <p className="text-sm text-foreground/60 mb-1">Amount</p>
            <p className="text-3xl font-bold text-primary">${amount.toFixed(2)}</p>
          </motion.div>
        )}

        {/* Progress Steps */}
        <div className="space-y-4 mb-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex items-center gap-4"
            >
              <motion.div
                animate={{ rotate: index === 1 ? 360 : 0 }}
                transition={{ duration: 2, repeat: index === 1 ? Infinity : 0 }}
                className="flex-shrink-0"
              >
                {index < 2 ? (
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-lg">{step.icon}</span>
                  </div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-950/40 flex items-center justify-center"
                  >
                    <Check className="w-6 h-6 text-green-600" />
                  </motion.div>
                )}
              </motion.div>

              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{step.name}</p>
                {index === 1 && (
                  <motion.div
                    animate={{ width: ['0%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-1 bg-primary/30 rounded-full mt-1 overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-primary"
                      animate={{ width: '100%' }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Animated dots */}
        <div className="flex justify-center gap-2 mb-6">
          {[0, 1, 2].map((dot) => (
            <motion.div
              key={dot}
              animate={{ y: [0, -8, 0] }}
              transition={{ delay: dot * 0.15, duration: 0.6, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-primary"
            />
          ))}
        </div>

        {/* Loading text */}
        <p className="text-center text-sm text-foreground/60 animate-pulse">
          Please wait, this should take a few seconds...
        </p>
      </motion.div>
    </motion.div>
  )
}
