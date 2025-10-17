"use client"

import { useState, useEffect } from "react"
import AnimatedLogo from "@/components/animated-logo"

export default function SimplePreloader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000) // 2 seconds

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="text-center">
        <AnimatedLogo size="2xl" />
      </div>
    </div>
  )
}