"use client"

import { useState, useEffect } from "react"
import AnimatedLogo from "@/components/animated-logo"

export function Preloader() {
  const [isVisible, setIsVisible] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
      // Start fade out after loading completes
      setTimeout(() => {
        setIsVisible(false)
      }, 50)
    }, 800) // Show preloader for 0.8 seconds

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div 
      className={`fixed inset-0 z-[99999] flex items-center justify-center bg-gradient-to-br from-gray-50 to-white transition-opacity duration-200 ${
        isLoading ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative">
        {/* Outer Ring */}
        <div className="absolute inset-0 w-40 h-40 border-4 border-gray-100 border-t-black rounded-full animate-spin"></div>
        
        {/* Inner Ring */}
        <div className="absolute inset-2 w-36 h-36 border-2 border-gray-50 border-b-yellow-500 rounded-full animate-spin" 
             style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        
        {/* Logo Container */}
        <div className="flex items-center justify-center w-40 h-40">
          <div className="animate-pulse">
            <AnimatedLogo size="lg" />
          </div>
        </div>
        
        {/* Loading Text */}
        <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
          <p className="text-sm text-gray-600 font-medium tracking-wide">Loading...</p>
        </div>
      </div>
    </div>
  )
}