'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { CreditCard, Lock } from 'lucide-react'

interface CardPaymentProps {
  onSubmit?: (cardData: CardData) => void
}

export interface CardData {
  cardNumber: string
  cardName: string
  expiryDate: string
  cvv: string
}

export function CardPayment({ onSubmit }: CardPaymentProps) {
  const [cardData, setCardData] = useState<CardData>({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  })

  const handleCardNumberChange = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const formatted = cleaned.replace(/(\d{4})/g, '$1 ').trim()
    setCardData(prev => ({ ...prev, cardNumber: formatted }))
  }

  const handleExpiryChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      const formatted = cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4)
      setCardData(prev => ({ ...prev, expiryDate: formatted }))
    } else {
      setCardData(prev => ({ ...prev, expiryDate: cleaned }))
    }
  }

  const handleCVVChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4)
    setCardData(prev => ({ ...prev, cvv: cleaned }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Card Preview */}
      <div className="relative">
        <div className="bg-gradient-to-br from-primary/80 to-accent/80 rounded-xl p-8 text-white min-h-48 flex flex-col justify-between shadow-lg">
          <div className="flex justify-between items-start">
            <CreditCard className="w-8 h-8" />
            <Lock className="w-5 h-5" />
          </div>

          <div>
            <p className="text-xs opacity-75 mb-2">Card Number</p>
            <p className="text-lg font-mono letter-spacing-widest mb-8">
              {cardData.cardNumber || '•••• •••• •••• ••••'}
            </p>

            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs opacity-75 mb-1">Card Holder</p>
                <p className="text-sm font-semibold">
                  {cardData.cardName || 'YOUR NAME'}
                </p>
              </div>

              <div>
                <p className="text-xs opacity-75 mb-1">Expires</p>
                <p className="text-sm font-mono">
                  {cardData.expiryDate || 'MM/YY'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Form */}
      <div className="space-y-4">
        {/* Card Number */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Card Number
          </label>
          <Input
            type="text"
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            value={cardData.cardNumber}
            onChange={(e) => handleCardNumberChange(e.target.value)}
            className="rounded-lg font-mono"
          />
        </div>

        {/* Card Holder Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Card Holder Name
          </label>
          <Input
            type="text"
            placeholder="John Doe"
            value={cardData.cardName}
            onChange={(e) => setCardData(prev => ({ ...prev, cardName: e.target.value.toUpperCase() }))}
            className="rounded-lg"
          />
        </div>

        {/* Expiry & CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Expiry Date
            </label>
            <Input
              type="text"
              placeholder="MM/YY"
              maxLength={5}
              value={cardData.expiryDate}
              onChange={(e) => handleExpiryChange(e.target.value)}
              className="rounded-lg font-mono"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              CVV
            </label>
            <Input
              type="password"
              placeholder="•••"
              maxLength={4}
              value={cardData.cvv}
              onChange={(e) => handleCVVChange(e.target.value)}
              className="rounded-lg font-mono"
            />
          </div>
        </div>

        {/* Info Box */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border/40">
          <p className="text-xs text-foreground/60">
            💳 This is a demo payment interface. Your card information is secure and will not be stored or processed.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
