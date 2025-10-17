"use client"

import { useState, useEffect } from "react"
import LuxePreloader from "./luxe-preloader"

interface PreloaderWrapperProps {
  children: React.ReactNode
}

export default function PreloaderWrapper({ children }: PreloaderWrapperProps) {
  const [showPreloader, setShowPreloader] = useState(true)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handlePreloaderComplete = () => {
    setShowPreloader(false)
  }

  if (!isClient) {
    return null
  }

  return (
    <>
      {showPreloader && (
        <LuxePreloader 
          onComplete={handlePreloaderComplete}
          minDuration={1500}
        />
      )}
      <div className={showPreloader ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}>
        {children}
      </div>
    </>
  )
}