"use client"

import { useEffect, useState } from "react"
import AnimatedLogo from "./animated-logo"

interface LuxePreloaderProps {
  onComplete?: () => void
  minDuration?: number
}

export default function LuxePreloader({ onComplete, minDuration = 2000 }: LuxePreloaderProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const startTime = Date.now()
    
    const handleLoad = () => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, minDuration - elapsed)
      
      setTimeout(() => {
        setIsLoaded(true)
        setTimeout(() => {
          setIsVisible(false)
          onComplete?.()
        }, 500)
      }, remaining)
    }

    if (document.readyState === 'complete') {
      handleLoad()
    } else {
      window.addEventListener('load', handleLoad)
      return () => window.removeEventListener('load', handleLoad)
    }
  }, [minDuration, onComplete])

  if (!isVisible) return null

  return (
    <div className={`fixed inset-0 z-[9999] bg-gradient-to-br from-gray-50 to-white flex items-center justify-center transition-opacity duration-500 ${isLoaded ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative flex items-center justify-center">
        {/* Rotating Ring */}
        <div className="absolute inset-0 w-32 h-32 rounded-full border-2 border-transparent bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 animate-spin" 
             style={{
               background: 'conic-gradient(from 0deg, #FFD700, #FFA500, #FF8C00, transparent, transparent, #FFD700)',
               mask: 'radial-gradient(circle, transparent 50px, black 52px)',
               WebkitMask: 'radial-gradient(circle, transparent 50px, black 52px)'
             }}>
        </div>
        
        {/* Inner Ring */}
        <div className="absolute inset-2 w-28 h-28 rounded-full border border-amber-200/30"></div>
        
        {/* Logo Container */}
        <div className="relative z-10 scale-75 animate-pulse">
          <AnimatedLogo size="lg" />
        </div>
        
        {/* Loading Text */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
        </div>
      </div>
    </div>
  )
}