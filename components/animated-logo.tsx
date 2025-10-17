"use client"

import React from "react"

interface AnimatedLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  className?: string
}

export default function AnimatedLogo({ size = "md", className = "" }: AnimatedLogoProps) {
  const sizeClasses = {
    xs: "w-20 h-7",
    sm: "w-28 h-10",
    md: "w-36 h-14", 
    lg: "w-52 h-20",
    xl: "w-60 h-22"
  }

  return (
    <div className={`${sizeClasses[size]} ${className} flex items-center justify-center group cursor-pointer bg-transparent`}>
      <svg
        viewBox="0 0 180 50"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FF8C00" />
          </linearGradient>
          <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="100%" stopColor="#2a2a2a" />
          </linearGradient>
        </defs>

        {/* Elegant Hanger Icon */}
        <g>
          {/* Hanger Hook */}
          <path
            d="M22 12 Q22 8 25 8 Q28 8 28 12"
            stroke="url(#goldGradient)"
            strokeWidth="3"
            fill="none"
          />
          
          {/* Main Hanger Bar */}
          <path
            d="M18 16 L32 16"
            stroke="url(#goldGradient)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          
          {/* Left Shoulder */}
          <path
            d="M18 16 Q15 18 13 22"
            stroke="url(#goldGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          
          {/* Right Shoulder */}
          <path
            d="M32 16 Q35 18 37 22"
            stroke="url(#goldGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Brand Text */}
        <g>
          <text
            x="55"
            y="22"
            fontFamily="Inter, -apple-system, sans-serif"
            fontSize="16"
            fontWeight="600"
            fill="url(#textGradient)"
            className="tracking-tight"
          >
            LUXE
          </text>
          <text
            x="55"
            y="35"
            fontFamily="Inter, -apple-system, sans-serif"
            fontSize="11"
            fontWeight="300"
            fill="url(#goldGradient)"
            className="tracking-widest uppercase"
          >
            FASHION
          </text>
        </g>

        {/* Subtle Accent Dots */}
        <circle
          cx="140"
          cy="18"
          r="1.5"
          fill="#D4AF37"
        />
        <circle
          cx="148"
          cy="28"
          r="1"
          fill="#FFD700"
        />
      </svg>
    </div>
  )
}