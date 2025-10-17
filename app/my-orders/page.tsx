"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"
import { OrderHistory } from "@/components/dashboard/order-history"
import { useAuth } from "@/lib/auth-context"
import { ShoppingBag, User, Sparkles } from "lucide-react"

export default function MyOrdersPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth")
    }
  }, [isAuthenticated, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-gray-600 mx-auto mb-6"></div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Loading Your Orders</h3>
          <p className="text-gray-600">Please wait while we fetch your order history...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gray-600 rounded-full">
                <ShoppingBag className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              My Orders
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <User className="w-5 h-5" />
              <p className="text-lg">
                Welcome back, <span className="font-semibold text-gray-700">{user.name || user.email}</span>
              </p>
            </div>
            <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
              Track your purchases, manage returns, and stay updated on delivery status
            </p>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <OrderHistory />
      </div>
      
      <Footer />
    </main>
  )
}