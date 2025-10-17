"use client"

import { useState, useEffect } from "react"
import { Shirt } from "lucide-react"

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
      <div className="flex items-center space-x-3 animate-pulse">
        <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center shadow-lg">
          <Shirt className="w-6 h-6 text-white" />
        </div>
        <span className="font-bold text-2xl text-gray-900">FashionHub</span>
      </div>
    </div>
  )
}