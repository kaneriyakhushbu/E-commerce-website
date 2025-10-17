'use client'

import { useEffect, useState } from 'react'
import { Shirt } from 'lucide-react'

export function FashionPreloader() {
  const [isVisible, setIsVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setTimeout(() => setIsVisible(false), 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 150)

    return () => clearInterval(progressInterval)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[99999] bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-gray-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-gray-400 rounded-full animate-pulse delay-300"></div>
        <div className="absolute bottom-32 left-1/3 w-16 h-16 border border-gray-400 rounded-full animate-pulse delay-700"></div>
      </div>

      <div className="text-center space-y-8">
        {/* Logo Animation */}
        <div className="relative">
          <div className="w-20 h-20 bg-black dark:bg-white rounded-2xl flex items-center justify-center shadow-2xl mx-auto animate-bounce">
            <Shirt className="w-10 h-10 text-white dark:text-black" />
          </div>
          <div className="absolute -inset-4 bg-black/10 dark:bg-white/10 rounded-3xl animate-ping"></div>
        </div>

        {/* Brand Name */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white animate-fade-in">
            FashionHub
          </h1>
          <p className="text-gray-600 dark:text-gray-400 animate-fade-in delay-300">
            Loading your style...
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 mx-auto space-y-2">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-gray-600 to-gray-900 dark:from-gray-300 dark:to-white rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {Math.round(progress)}%
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-gray-600 dark:bg-gray-300 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-gray-600 dark:bg-gray-300 rounded-full animate-bounce delay-100"></div>
          <div className="w-3 h-3 bg-gray-600 dark:bg-gray-300 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .delay-300 {
          animation-delay: 300ms;
        }
      `}</style>
    </div>
  )
}