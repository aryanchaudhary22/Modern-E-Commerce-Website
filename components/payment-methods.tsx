'use client'

import { motion } from 'framer-motion'
import { PaymentMethod } from '@/lib/payment-context'
import { Button } from '@/components/ui/button'
import { CreditCard, Smartphone, Truck, Check } from 'lucide-react'

interface PaymentMethodsProps {
  selectedMethod: PaymentMethod
  onSelectMethod: (method: PaymentMethod) => void
}

export function PaymentMethods({ selectedMethod, onSelectMethod }: PaymentMethodsProps) {
  const methods = [
    {
      id: 'upi' as PaymentMethod,
      name: 'UPI Payment',
      description: 'Pay directly using UPI apps',
      icon: Smartphone,
    },
    {
      id: 'card' as PaymentMethod,
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, or Amex',
      icon: CreditCard,
    },
    {
      id: 'cod' as PaymentMethod,
      name: 'Cash on Delivery',
      description: 'Pay when your order arrives',
      icon: Truck,
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground mb-6">Select Payment Method</h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {methods.map((method) => {
          const Icon = method.icon
          const isSelected = selectedMethod === method.id

          return (
            <motion.button
              key={method.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectMethod(method.id)}
              className={`relative p-6 rounded-lg border-2 transition-all text-left ${
                isSelected
                  ? 'border-primary bg-primary/5'
                  : 'border-border/40 bg-card hover:border-border/60'
              }`}
            >
              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-4 h-4 text-primary-foreground" />
                </div>
              )}

              <div className="flex items-start gap-3 mb-4">
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/10' : 'bg-muted'}`}>
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-foreground/60'}`} />
                </div>
              </div>

              <h4 className="font-semibold text-foreground mb-1">{method.name}</h4>
              <p className="text-sm text-foreground/60">{method.description}</p>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
