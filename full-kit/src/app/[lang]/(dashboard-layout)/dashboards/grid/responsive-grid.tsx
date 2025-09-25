"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface GridProps {
  columns: number
  containerRef?: React.RefObject<HTMLDivElement>
}

export default function ResponsiveGrid({ columns, containerRef }: GridProps) {
  const [rows, setRows] = useState(0)
  const [cellSize, setCellSize] = useState(0)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const calculateDimensions = () => {
      // Use container width if available, otherwise use viewport width
      const containerWidth = containerRef?.current ? containerRef.current.offsetWidth : window.innerWidth
      const containerHeight = containerRef?.current ? containerRef.current.offsetHeight : window.innerHeight

      const newCellSize = containerWidth / columns
      setCellSize(newCellSize)

      const calculatedRows = Math.ceil(containerHeight / newCellSize)
      setRows(calculatedRows)
    }

    calculateDimensions()
    window.addEventListener("resize", calculateDimensions)

    return () => {
      window.removeEventListener("resize", calculateDimensions)
    }
  }, [columns, containerRef, isMounted])

  if (!isMounted) {
    return null
  }

  return (
    <div
      className="absolute inset-0 z-0 grid pointer-events-none"
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
      }}
    >
      {Array.from({ length: columns * rows }).map((_, index) => (
        <div
          key={index}
          className="border border-dashed border-gray-500/40 dark:border-gray-400/30"
          style={{
            width: `${cellSize}px`,
            height: `${cellSize}px`,
          }}
        />
      ))}
    </div>
  )
}
