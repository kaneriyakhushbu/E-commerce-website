'use client'

import { Logo } from '@/components/shared/logo'

interface SpinningLoaderProps {
  isAnimating: boolean
}

export function SpinningLoader({ isAnimating }: SpinningLoaderProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white dark:bg-gray-900">
      <div className="flex flex-col items-center space-y-8">
        {/* Logo with spinning animation */}
        <div className="relative">
          {/* Spinning circle */}
          <div className={`w-24 h-24 border-4 border-gray-200 border-t-black rounded-full transition-transform duration-1000 ease-in-out ${
            isAnimating ? 'animate-spin' : ''
          }`} />
          
          {/* Logo in center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`transition-all duration-700 ease-out ${
              isAnimating ? 'scale-100 opacity-100' : 'scale-110 opacity-90'
            }`}>
              <Logo size="md" showText={false} />
            </div>
          </div>
        </div>
        
        {/* Brand name */}
        <div className={`transition-all duration-700 ease-out ${
          isAnimating ? 'opacity-100 translate-y-0' : 'opacity-90 translate-y-2'
        }`}>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            FashionHub
          </h1>
        </div>
        
        {/* Loading text */}
        <div className={`text-sm font-medium text-gray-600 dark:text-gray-400 transition-opacity duration-500 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}>
          Loading your fashion experience...
        </div>
      </div>
    </div>
  )
}