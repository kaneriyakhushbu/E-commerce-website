'use client'

import { Logo } from '@/components/shared/logo'

interface SlidingPanelLoaderProps {
  isAnimating: boolean
}

export function SlidingPanelLoader({ isAnimating }: SlidingPanelLoaderProps) {
  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-900 overflow-hidden">
      {/* Main content area */}
      <div className="flex items-center justify-center min-h-screen">
        <div className={`flex flex-col items-center transition-all duration-1000 ease-out ${
          isAnimating ? 'scale-100 opacity-100' : 'scale-105 opacity-90'
        }`}>
          <Logo size="lg" showText={false} className="mb-6" />
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">FashionHub</h2>
            <div className="w-32 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className={`h-full bg-black rounded-full transition-transform duration-2000 ease-out ${
                isAnimating ? 'translate-x-0' : 'translate-x-full'
              }`} style={{ width: '100%', transform: isAnimating ? 'translateX(-100%)' : 'translateX(0%)' }} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Sliding panels */}
      <div className={`absolute inset-y-0 left-0 w-1/2 bg-black transition-transform duration-1000 ease-in-out ${
        isAnimating ? 'translate-x-0' : '-translate-x-full'
      }`} />
      <div className={`absolute inset-y-0 right-0 w-1/2 bg-black transition-transform duration-1000 ease-in-out ${
        isAnimating ? 'translate-x-0' : 'translate-x-full'
      }`} />
    </div>
  )
}