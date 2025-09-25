"use client"

import type React from "react"
import { motion } from "framer-motion"

interface StripedProgressBarProps {
  progress: number
  color1: string
  color2: string
  height?: string
  className?: string
}

const StripedProgressBar: React.FC<StripedProgressBarProps> = ({
  progress,
  color1,
  color2,
  height = "20px",
  className = "",
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress))

  return (
    <div
      className={`relative w-full overflow-hidden rounded-full ${className}`}
      style={{ height }}
      role="progressbar"
      aria-valuenow={clampedProgress}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full w-full animate-[stripes_3s_linear_infinite] bg-[length:30px_30px]"
        style={{
          backgroundImage: `linear-gradient(
            45deg,
            ${color1} 25%,
            ${color2} 25%,
            ${color2} 50%,
            ${color1} 50%,
            ${color1} 75%,
            ${color2} 75%,
            ${color2} 100%
          )`,
        }}
        initial={{ width: 0 }}
        animate={{ width: `${clampedProgress}%` }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />
    </div>
  )
}

export default StripedProgressBar

// Compare this snippet from components/ui/progress-bars/animated/components/striped-progress-bar.tsx
