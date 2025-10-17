"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface CartToastProps {
  show: boolean
  productName: string
  onClose: () => void
}

export function CartToast({ show, productName, onClose }: CartToastProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setIsVisible(true)
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(onClose, 300)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null

  return (
    <div className={`fixed top-20 right-4 z-[100] transition-all duration-300 ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 p-4 min-w-[320px] max-w-md">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
              Added to cart!
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {productName}
            </p>
            <div className="flex gap-2 mt-3">
              <Button size="sm" variant="outline" onClick={onClose} className="text-xs h-8">
                Continue Shopping
              </Button>
              <Button size="sm" asChild className="text-xs h-8 bg-gray-900 hover:bg-gray-800">
                <Link href="/cart">
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  View Cart
                </Link>
              </Button>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
