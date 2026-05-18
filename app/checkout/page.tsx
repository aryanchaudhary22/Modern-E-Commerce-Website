'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PaymentMethods } from '@/components/payment-methods'
import { CardPayment } from '@/components/card-payment'
import { UPIPayment } from '@/components/upi-payment'
import { CODPayment } from '@/components/cod-payment'
import { PaymentProcessing } from '@/components/payment-processing'
import { useCart } from '@/lib/cart-context'
import { usePayment, PaymentMethod, OrderAddress } from '@/lib/payment-context'
import { ArrowRight, Check } from 'lucide-react'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCart()
  const { setPaymentMethod, addOrder } = usePayment()
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('card')
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState<'shipping' | 'payment' | 'review'>('shipping')

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  })

  const [sameAsShipping, setSameAsShipping] = useState(true)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const subtotal = getTotalPrice()
  const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 10) : 0
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.street.trim()) newErrors.street = 'Street address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleNextStep = () => {
    if (currentStep === 'shipping') {
      if (validateForm()) {
        setCurrentStep('payment')
      }
    } else if (currentStep === 'payment') {
      setCurrentStep('review')
    }
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    setPaymentMethod(selectedPaymentMethod)

    // Simulate processing time (3-5 seconds)
    await new Promise(resolve => setTimeout(resolve, 4000))

    const address: OrderAddress = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      street: formData.street,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      country: formData.country,
    }

    const orderId = addOrder({
      items,
      subtotal,
      shipping,
      tax,
      total,
      status: 'processing',
      billingAddress: address,
      shippingAddress: address,
      paymentMethod: selectedPaymentMethod,
    })

    clearCart()
    setIsProcessing(false)

    // Redirect to success page
    router.push(`/order/success/${orderId}`)
  }

  if (items.length === 0 && !isProcessing) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
            <Button onClick={() => router.push('/products')} className="rounded-lg">
              Continue Shopping
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {isProcessing && <PaymentProcessing paymentMethod={selectedPaymentMethod} amount={total} isProcessing={isProcessing} />}

        {/* Page Header */}
        <section className="border-b border-border/40 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Checkout</h1>

            {/* Step Indicator */}
            <div className="flex items-center justify-between max-w-md">
              {(['shipping', 'payment', 'review'] as const).map((step, index) => (
                <div key={step} className="flex items-center">
                  <motion.div
                    animate={{
                      scale: currentStep === step ? 1.1 : 1,
                    }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      currentStep === step || (currentStep === 'payment' && step === 'shipping') || (currentStep === 'review')
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground/60'
                    }`}
                  >
                    {(currentStep === 'payment' && step === 'shipping') ||
                    (currentStep === 'review' && (step === 'shipping' || step === 'payment')) ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </motion.div>

                  {index < 2 && (
                    <div
                      className={`h-1 w-12 mx-2 transition-all ${
                        currentStep !== 'shipping' && index === 0 ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Checkout Content */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Shipping Information */}
              {(currentStep === 'shipping' || currentStep === 'payment' || currentStep === 'review') && (
                <div className={currentStep === 'shipping' ? 'block' : 'p-6 rounded-lg border border-border/40 bg-card'}>
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                      1
                    </div>
                    Shipping Address
                  </h2>

                  {currentStep === 'shipping' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <Input
                        placeholder="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.firstName ? 'border-red-500' : ''}`}
                      />
                      <Input
                        placeholder="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.lastName ? 'border-red-500' : ''}`}
                      />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.email ? 'border-red-500' : ''}`}
                      />
                      <Input
                        placeholder="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.phone ? 'border-red-500' : ''}`}
                      />
                      <Input
                        placeholder="Street Address"
                        name="street"
                        value={formData.street}
                        onChange={handleInputChange}
                        className={`rounded-lg md:col-span-2 ${errors.street ? 'border-red-500' : ''}`}
                      />
                      <Input
                        placeholder="City"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.city ? 'border-red-500' : ''}`}
                      />
                      <Input
                        placeholder="State"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.state ? 'border-red-500' : ''}`}
                      />
                      <Input
                        placeholder="ZIP Code"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className={`rounded-lg ${errors.zipCode ? 'border-red-500' : ''}`}
                      />
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                      >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                      </select>
                    </div>
                  )}

                  {(currentStep === 'payment' || currentStep === 'review') && (
                    <div className="text-sm text-foreground/70 space-y-1">
                      <p>{formData.firstName} {formData.lastName}</p>
                      <p>{formData.street}</p>
                      <p>{formData.city}, {formData.state} {formData.zipCode}</p>
                      <p>{formData.email}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Payment Method */}
              {(currentStep === 'payment' || currentStep === 'review') && (
                <div className={currentStep === 'payment' ? 'block' : 'p-6 rounded-lg border border-border/40 bg-card'}>
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                      2
                    </div>
                    Payment Method
                  </h2>

                  {currentStep === 'payment' && (
                    <div className="space-y-6">
                      <PaymentMethods
                        selectedMethod={selectedPaymentMethod}
                        onSelectMethod={setSelectedPaymentMethod}
                      />

                      {/* Payment Details */}
                      {selectedPaymentMethod === 'card' && <CardPayment />}
                      {selectedPaymentMethod === 'upi' && <UPIPayment amount={total} />}
                      {selectedPaymentMethod === 'cod' && <CODPayment amount={total} />}
                    </div>
                  )}

                  {currentStep === 'review' && (
                    <p className="text-sm text-foreground/70">
                      Payment method: <span className="font-semibold capitalize">{selectedPaymentMethod}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Order Review */}
              {currentStep === 'review' && (
                <div className="p-6 rounded-lg border border-border/40 bg-card">
                  <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                      3
                    </div>
                    Review Order
                  </h2>

                  <div className="space-y-4">
                    {items.map(item => (
                      <div key={item.product.id} className="flex justify-between text-sm">
                        <span className="text-foreground/70">
                          {item.product.name} x {item.quantity}
                        </span>
                        <span className="font-semibold text-foreground">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 justify-between">
                <Button
                  variant="outline"
                  className="rounded-lg"
                  onClick={() => {
                    if (currentStep === 'payment') setCurrentStep('shipping')
                    else if (currentStep === 'review') setCurrentStep('payment')
                    else router.push('/cart')
                  }}
                  disabled={currentStep === 'shipping'}
                >
                  Back
                </Button>

                {currentStep !== 'review' && (
                  <Button onClick={handleNextStep} className="rounded-lg">
                    Continue
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                )}

                {currentStep === 'review' && (
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="rounded-lg"
                  >
                    {isProcessing ? 'Processing...' : 'Place Order'}
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Order Summary Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 p-6 rounded-xl border border-border/40 bg-card">
                <h2 className="text-lg font-bold text-foreground mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-border/40 max-h-64 overflow-y-auto">
                  {items.map(item => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-foreground/70">
                        {item.product.name.substring(0, 20)}...
                      </span>
                      <span className="font-semibold text-foreground">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
