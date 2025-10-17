'use client'

import { useEffect, useState } from 'react'

export default function ModernPreloader() {
  const [isVisible, setIsVisible] = useState(true)
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false)
      setTimeout(() => setIsVisible(false), 500)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className={`preloader ${!isAnimating ? 'fade-out' : ''}`}>
      <div className="loader-content">
        <div className="logo-container">
          <div className="logo-circle">
            <span>S</span>
          </div>
        </div>
        <div className="loading-dots">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>

      <style jsx>{`
        .preloader {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: #f5f5f5;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          transition: opacity 0.5s ease-out;
        }

        .preloader.fade-out {
          opacity: 0;
        }

        .loader-content {
          text-align: center;
        }

        .logo-container {
          margin-bottom: 30px;
        }

        .logo-circle {
          width: 80px;
          height: 80px;
          border: 3px solid #4A90E2;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          animation: pulse 2s ease-in-out infinite;
        }

        .logo-circle span {
          font-size: 32px;
          font-weight: 700;
          color: #4A90E2;
        }

        .loading-dots {
          display: flex;
          gap: 8px;
          justify-content: center;
        }

        .dot {
          width: 12px;
          height: 12px;
          background: #4A90E2;
          border-radius: 50%;
          animation: bounce 1.4s ease-in-out infinite both;
        }

        .dot:nth-child(1) { animation-delay: -0.32s; }
        .dot:nth-child(2) { animation-delay: -0.16s; }

        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            border-color: #4A90E2;
          }
          50% { 
            transform: scale(1.05);
            border-color: #6BA3F0;
          }
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}