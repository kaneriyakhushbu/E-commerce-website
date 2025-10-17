'use client'

import { LogoSVG } from './logo-svg'

interface SpinningLoaderProps {
  isAnimating: boolean
}

export function SpinningLoader({ isAnimating }: SpinningLoaderProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="relative">
        {/* Spinning circle */}
        <div className={`w-20 h-20 border-4 border-muted border-t-primary rounded-full transition-transform duration-1000 ease-in-out ${
          isAnimating ? 'animate-spin' : ''
        }`} />
        
        {/* Logo in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`transition-all duration-700 ease-out ${
            isAnimating ? 'scale-100 opacity-100' : 'scale-110 opacity-90'
          }`}>
            <LogoSVG className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>
      
      {/* Loading text */}
      <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2">
        <div className={`text-sm font-medium text-muted-foreground transition-opacity duration-500 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}>
          Loading StyleHub...
        </div>
      </div>
    </div>
  )
}