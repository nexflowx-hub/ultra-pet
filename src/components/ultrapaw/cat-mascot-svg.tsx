import React from 'react'

interface CatMascotSVGProps {
  size?: number
  className?: string
}

export function CatMascotSVG({ size = 40, className }: CatMascotSVGProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left Ear */}
      <path
        d="M30 52L18 18L48 38L30 52Z"
        fill="#059669"
      />
      {/* Right Ear */}
      <path
        d="M90 52L102 18L72 38L90 52Z"
        fill="#059669"
      />
      {/* Inner Left Ear */}
      <path
        d="M32 48L24 24L44 38L32 48Z"
        fill="#10B981"
      />
      {/* Inner Right Ear */}
      <path
        d="M88 48L96 24L76 38L88 48Z"
        fill="#10B981"
      />
      {/* Head */}
      <ellipse
        cx="60"
        cy="68"
        rx="38"
        ry="34"
        fill="#059669"
      />
      {/* Face patch */}
      <ellipse
        cx="60"
        cy="78"
        rx="24"
        ry="18"
        fill="#10B981"
      />
      {/* Left Eye */}
      <ellipse
        cx="46"
        cy="62"
        rx="8"
        ry="9"
        fill="white"
      />
      {/* Right Eye */}
      <ellipse
        cx="74"
        cy="62"
        rx="8"
        ry="9"
        fill="white"
      />
      {/* Left Pupil */}
      <ellipse
        cx="47"
        cy="63"
        rx="4.5"
        ry="5.5"
        fill="#2D1B0E"
      />
      {/* Right Pupil */}
      <ellipse
        cx="73"
        cy="63"
        rx="4.5"
        ry="5.5"
        fill="#2D1B0E"
      />
      {/* Left Eye Shine */}
      <circle
        cx="49"
        cy="60"
        r="2"
        fill="white"
      />
      {/* Right Eye Shine */}
      <circle
        cx="75"
        cy="60"
        r="2"
        fill="white"
      />
      {/* Nose */}
      <path
        d="M57 73L60 76L63 73L60 71L57 73Z"
        fill="#F97316"
      />
      {/* Mouth */}
      <path
        d="M60 76Q54 82 50 80"
        stroke="#2D1B0E"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M60 76Q66 82 70 80"
        stroke="#2D1B0E"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left Whiskers */}
      <line x1="20" y1="68" x2="42" y2="72" stroke="#2D1B0E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <line x1="18" y1="76" x2="42" y2="76" stroke="#2D1B0E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <line x1="20" y1="84" x2="42" y2="80" stroke="#2D1B0E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* Right Whiskers */}
      <line x1="100" y1="68" x2="78" y2="72" stroke="#2D1B0E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <line x1="102" y1="76" x2="78" y2="76" stroke="#2D1B0E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <line x1="100" y1="84" x2="78" y2="80" stroke="#2D1B0E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* Cheek blush - left */}
      <ellipse cx="38" cy="78" rx="6" ry="4" fill="#F97316" opacity="0.2" />
      {/* Cheek blush - right */}
      <ellipse cx="82" cy="78" rx="6" ry="4" fill="#F97316" opacity="0.2" />
    </svg>
  )
}