import React from "react"

interface StaticLogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
  variant?: "light" | "dark"
}

export default function StaticLogo({ size = "md", className = "", variant = "light" }: StaticLogoProps) {
  const sizeClasses = {
    sm: "w-28 h-10",
    md: "w-36 h-14",
    lg: "w-52 h-20"
  }

  const colors = {
    light: {
      text: "#000000",
      accent: "#D4AF37"
    },
    dark: {
      text: "#ffffff",
      accent: "#FFD700"
    }
  }

  return (
    <div className={`${sizeClasses[size]} ${className} flex items-center justify-center`}>
      <svg
        viewBox="0 0 180 50"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`goldGradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors[variant].accent} />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>

        {/* Hanger Icon */}
        <g>
          <path
            d="M22 12 Q22 8 25 8 Q28 8 28 12"
            stroke={`url(#goldGradient-${variant})`}
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M18 16 L32 16"
            stroke={`url(#goldGradient-${variant})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M18 16 Q15 18 13 22"
            stroke={`url(#goldGradient-${variant})`}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M32 16 Q35 18 37 22"
            stroke={`url(#goldGradient-${variant})`}
            strokeWidth="2"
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
            fill={colors[variant].text}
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
            fill={colors[variant].accent}
            className="tracking-widest uppercase"
          >
            FASHION
          </text>
        </g>

        {/* Decorative Elements */}
        <circle cx="140" cy="18" r="1.5" fill={colors[variant].accent} />
        <circle cx="148" cy="28" r="1" fill="#FFD700" />
      </svg>
    </div>
  )
}