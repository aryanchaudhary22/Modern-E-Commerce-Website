'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { CartItem } from './cart-context'

export type PaymentMethod = 'upi' | 'card' | 'cod'

export interface OrderAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface Order {
  id: string
  date: string
  items: CartItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  trackingNumber?: string
  billingAddress: OrderAddress
  shippingAddress: OrderAddress
  paymentMethod: PaymentMethod
}

interface PaymentContextType {
  paymentMethod: PaymentMethod
  setPaymentMethod: (method: PaymentMethod) => void
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'date'>) => string
  getOrder: (orderId: string) => Order | undefined
  getOrdersByEmail: (email: string) => Order[]
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined)

export function PaymentProvider({ children }: { children: React.ReactNode }) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('orders')
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders))
      } catch (error) {
        console.error('Failed to load orders from localStorage:', error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever orders change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('orders', JSON.stringify(orders))
    }
  }, [orders, isLoaded])

  const addOrder = (order: Omit<Order, 'id' | 'date'>): string => {
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const newOrder: Order = {
      ...order,
      id: orderId,
      date: new Date().toISOString(),
    }
    setOrders(prevOrders => [...prevOrders, newOrder])
    return orderId
  }

  const getOrder = (orderId: string): Order | undefined => {
    return orders.find(o => o.id === orderId)
  }

  const getOrdersByEmail = (email: string): Order[] => {
    return orders.filter(o => o.billingAddress.email === email)
  }

  const value: PaymentContextType = {
    paymentMethod,
    setPaymentMethod,
    orders,
    addOrder,
    getOrder,
    getOrdersByEmail,
  }

  return <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>
}

export function usePayment() {
  const context = useContext(PaymentContext)
  if (context === undefined) {
    throw new Error('usePayment must be used within a PaymentProvider')
  }
  return context
}
