"use client"

// Payment service for handling Razorpay and Stripe integrations
export interface PaymentDetails {
  amount: number
  currency: string
  orderId: string
  customerEmail: string
  customerName: string
}

export interface PaymentResult {
  success: boolean
  paymentId?: string
  error?: string
}

// Razorpay integration (demo)
export const processRazorpayPayment = async (details: PaymentDetails): Promise<PaymentResult> => {
  return new Promise((resolve) => {
    // Simulate Razorpay payment processing
    setTimeout(() => {
      const success = Math.random() > 0.1 // 90% success rate for demo
      
      if (success) {
        resolve({
          success: true,
          paymentId: `rzp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        })
      } else {
        resolve({
          success: false,
          error: "Payment failed. Please try again."
        })
      }
    }, 2000)
  })
}

// Stripe integration (demo)
export const processStripePayment = async (details: PaymentDetails): Promise<PaymentResult> => {
  return new Promise((resolve) => {
    // Simulate Stripe payment processing
    setTimeout(() => {
      const success = Math.random() > 0.1 // 90% success rate for demo
      
      if (success) {
        resolve({
          success: true,
          paymentId: `pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        })
      } else {
        resolve({
          success: false,
          error: "Payment processing failed. Please check your card details."
        })
      }
    }, 2500)
  })
}

// COD processing
export const processCODOrder = async (details: PaymentDetails): Promise<PaymentResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        paymentId: `cod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      })
    }, 1000)
  })
}