'use client'

import { useState, useEffect } from 'react'
import { FashionPreloader } from './fashion-preloader'

interface PageWrapperProps {
  children: React.ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 2500)
    const hideTimer = setTimeout(() => setIsLoading(false), 3000)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <>
      {isLoading && (
        <div className={fadeOut ? 'animate-fade-out' : ''}>
          <FashionPreloader />
        </div>
      )}
      <div className={isLoading ? 'opacity-0' : 'animate-fade-in'}>
        {children}
      </div>

      <style jsx>{`
        @keyframes fade-out {
          to { opacity: 0; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-out {
          animation: fade-out 0.5s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-in;
        }
      `}</style>
    </>
  )
}