'use client'

import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Smartphone, QrCode } from 'lucide-react'

interface UPIPaymentProps {
  amount?: number
  onSubmit?: (upiId: string) => void
}

export function UPIPayment({ amount, onSubmit }: UPIPaymentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* QR Code Display */}
      <div className="flex justify-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative bg-gradient-to-br from-muted to-muted/50 rounded-xl p-8 border border-border/40"
        >
          <div className="relative w-48 h-48 bg-white rounded-lg flex items-center justify-center overflow-hidden">
            {/* Fake QR Code Grid */}
            <div className="grid grid-cols-8 gap-0.5">
              {[...Array(64)].map((_, i) => (
                <div
                  key={i}
                  className={`w-4 h-4 ${Math.random() > 0.7 ? 'bg-foreground' : 'bg-white'}`}
                />
              ))}
            </div>

            {/* Scan instruction */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
              <QrCode className="w-12 h-12 text-white" />
            </div>
          </div>

          <p className="text-center text-sm text-foreground/60 mt-4">
            Scan with any UPI app
          </p>
        </motion.div>
      </div>

      {/* UPI ID Input */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            UPI ID
          </label>
          <div className="relative">
            <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <Input
              type="text"
              placeholder="yourname@upi"
              className="pl-10 rounded-lg"
            />
          </div>
          <p className="text-xs text-foreground/60 mt-2">
            Example: amit.jain@okhdfcbank
          </p>
        </div>

        {/* Amount Display */}
        {amount && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-lg bg-primary/5 border border-primary/20"
          >
            <p className="text-sm text-foreground/60 mb-1">Amount to Pay</p>
            <p className="text-2xl font-bold text-primary">₹{Math.round(amount * 83)}</p>
          </motion.div>
        )}

        {/* Information Box */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border/40 space-y-2">
          <p className="text-xs font-semibold text-foreground/70">How it works:</p>
          <ul className="text-xs text-foreground/60 space-y-1">
            <li>✓ Enter your UPI ID</li>
            <li>✓ Verify the amount</li>
            <li>✓ Authenticate on your UPI app</li>
            <li>✓ Payment complete!</li>
          </ul>
        </div>

        {/* Demo Note */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border/40">
          <p className="text-xs text-foreground/60">
            💳 This is a demo UPI payment interface. No real transactions will be processed.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
