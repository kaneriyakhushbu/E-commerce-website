import { Shirt } from "lucide-react"
import Link from "next/link"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
  href?: string
}

export function Logo({ size = "md", showText = true, className = "", href }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10", 
    lg: "w-16 h-16"
  }
  
  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-8 h-8"
  }
  
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl"
  }

  const LogoContent = () => (
    <div className={`flex items-center space-x-3 group ${className}`}>
      <div className="relative">
        <div className={`${sizeClasses[size]} bg-black rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-black/25 transition-all duration-300 group-hover:scale-105`}>
          <Shirt className={`${iconSizes[size]} text-white`} />
        </div>
      </div>
      {showText && (
        <div className="hidden sm:block">
          <span className={`font-bold ${textSizes[size]} text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-gray-300 transition-colors duration-300`}>
            FashionHub
          </span>
        </div>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href}>
        <LogoContent />
      </Link>
    )
  }

  return <LogoContent />
}