"use client"

import { useEffect, useState } from "react"
import { ThemeProvider } from "./components/theme-provider"
import dynamic from "next/dynamic"

// Import CSS globally
import "./grid-styles.css"

// Use Next.js dynamic import with ssr: false for the component
const GridLayoutComponent = dynamic(() => import("./grid-layout-component"), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-screen">Loading grid layout...</div>,
})

export default function Page() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <ThemeProvider defaultTheme="dark" attribute="class" enableSystem disableTransitionOnChange>
      <main className={`max-h-[calc(100vh-110px)] overflow-hidden`}>
        {isMounted ? (
          <GridLayoutComponent />
        ) : (
          <div className="flex items-center justify-center h-screen">Loading...</div>
        )}
      </main>
    </ThemeProvider>
  )
}
