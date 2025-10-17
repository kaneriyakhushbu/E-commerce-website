'use client'

import { useEffect, useState } from 'react'
import { SpinningLoader } from './spinning-loader'
import { SlidingPanelLoader } from './sliding-panel-loader'

interface PreloaderProps {
  type?: 'spinning' | 'sliding'
  duration?: number
  onComplete?: () => void
}

export function Preloader({ 
  type = 'spinning', 
  duration = 2500,
  onComplete 
}: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false)
      setTimeout(() => {
        setIsVisible(false)
        onComplete?.()
      }, 500)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onComplete])

  if (!isVisible) return null

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-500 ${
      isAnimating ? 'opacity-100' : 'opacity-0'
    }`}>
      {type === 'spinning' ? (
        <SpinningLoader isAnimating={isAnimating} />
      ) : (
        <SlidingPanelLoader isAnimating={isAnimating} />
      )}
    </div>
  )
}