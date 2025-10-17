'use client'

import { LogoSVG } from './logo-svg'

interface SlidingPanelLoaderProps {
  isAnimating: boolean
}

export function SlidingPanelLoader({ isAnimating }: SlidingPanelLoaderProps) {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Main content area */}
      <div className="flex items-center justify-center min-h-screen">
        <div className={`transition-all duration-1000 ease-out ${
          isAnimating ? 'scale-100 opacity-100' : 'scale-105 opacity-90'
        }`}>
          <LogoSVG className="w-16 h-16 text-primary mb-4" />
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">StyleHub</h2>
            <div className="w-32 h-1 bg-muted rounded-full overflow-hidden">
              <div className={`h-full bg-primary rounded-full transition-transform duration-2000 ease-out ${
                isAnimating ? 'translate-x-0' : 'translate-x-full'
              }`} style={{ width: '100%', transform: isAnimating ? 'translateX(-100%)' : 'translateX(0%)' }} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Sliding panels */}
      <div className={`absolute inset-y-0 left-0 w-1/2 bg-primary transition-transform duration-1000 ease-in-out ${
        isAnimating ? 'translate-x-0' : '-translate-x-full'
      }`} />
      <div className={`absolute inset-y-0 right-0 w-1/2 bg-primary transition-transform duration-1000 ease-in-out ${
        isAnimating ? 'translate-x-0' : 'translate-x-full'
      }`} />
    </div>
  )
}