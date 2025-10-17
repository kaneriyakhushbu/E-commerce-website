interface LogoSVGProps {
  className?: string
}

export function LogoSVG({ className = "w-8 h-8" }: LogoSVGProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Stylized S for StyleHub */}
      <path
        d="M25 20 Q15 20 15 30 Q15 40 25 40 L75 40 Q85 40 85 50 Q85 60 75 60 L50 60 Q40 60 40 70 Q40 80 50 80 L75 80 Q85 80 85 70"
        stroke="currentColor"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fashion accent dots */}
      <circle cx="20" cy="15" r="3" />
      <circle cx="80" cy="85" r="3" />
      <circle cx="85" cy="15" r="2" opacity="0.7" />
      <circle cx="15" cy="85" r="2" opacity="0.7" />
    </svg>
  )
}