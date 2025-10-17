'use client'

import { useEffect, useRef } from 'react'

interface LottieLoaderProps {
  animationData: any
  className?: string
  loop?: boolean
  autoplay?: boolean
}

export function LottieLoader({ 
  animationData, 
  className = "w-32 h-32",
  loop = true,
  autoplay = true 
}: LottieLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let animation: any = null

    const loadLottie = async () => {
      try {
        const lottie = await import('lottie-web')
        
        if (containerRef.current) {
          animation = lottie.default.loadAnimation({
            container: containerRef.current,
            renderer: 'svg',
            loop,
            autoplay,
            animationData
          })
        }
      } catch (error) {
        console.warn('Lottie not available, falling back to CSS animation')
      }
    }

    loadLottie()

    return () => {
      if (animation) {
        animation.destroy()
      }
    }
  }, [animationData, loop, autoplay])

  return <div ref={containerRef} className={className} />
}