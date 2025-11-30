"use client"

import { useState, useEffect, useMemo, useRef, forwardRef } from "react"
import { createPortal } from "react-dom"
import * as LucideIcons from "lucide-react"
import { Search } from "lucide-react"
import { useVirtualizer } from "@tanstack/react-virtual"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import useClickOutside from '@/hooks/useClickOutside'

const CATEGORIES = [
  "accessibility",
  "account",
  "animals",
  "arrows",
  "brands",
  "buildings",
  "charts",
  "communication",
  "connectivity",
  "cursors",
  "design",
  "development",
  "devices",
  "emoji",
  "files",
  "finance",
  "food-beverage",
  "gaming",
  "home",
  "layout",
  "mail",
  "math",
  "medical",
  "multimedia",
  "nature",
  "navigation",
  "notifications",
  "people",
  "photography",
  "science",
  "seasons",
  "security",
  "shapes",
  "shopping",
  "social",
  "sports",
  "sustainability",
  "text",
  "time",
  "tools",
  "transportation",
  "travel",
  "weather",
]

// Map of icon names to categories (simplified - in production, use lucide's metadata)
const getIconCategory = (iconName: string): string[] => {
  const name = iconName.toLowerCase()
  const categories: string[] = []

  // Simple keyword matching for demo purposes
  if (name.includes("arrow") || name.includes("chevron")) categories.push("arrows")
  if (name.includes("mail") || name.includes("message") || name.includes("chat"))
    categories.push("communication", "mail")
  if (name.includes("home") || name.includes("house")) categories.push("home")
  if (name.includes("user") || name.includes("person") || name.includes("people")) categories.push("people", "account")
  if (name.includes("file") || name.includes("folder") || name.includes("document")) categories.push("files")
  if (name.includes("heart") || name.includes("star") || name.includes("smile")) categories.push("emoji")
  if (name.includes("settings") || name.includes("tool") || name.includes("wrench")) categories.push("tools")
  if (name.includes("calendar") || name.includes("clock") || name.includes("timer")) categories.push("time")
  if (name.includes("chart") || name.includes("graph") || name.includes("trending")) categories.push("charts")
  if (name.includes("lock") || name.includes("shield") || name.includes("key")) categories.push("security")
  if (name.includes("car") || name.includes("plane") || name.includes("train")) categories.push("transportation")
  if (name.includes("cloud") || name.includes("sun") || name.includes("rain")) categories.push("weather")
  if (name.includes("shopping") || name.includes("cart") || name.includes("bag")) categories.push("shopping")
  if (name.includes("camera") || name.includes("image") || name.includes("photo")) categories.push("photography")
  if (name.includes("music") || name.includes("video") || name.includes("play")) categories.push("multimedia")

  return categories.length > 0 ? categories : ["design"]
}

interface IconSelectorPopupProps {
  anchorElement: HTMLElement
  onSelect: (iconName: string) => void
  onClose: () => void
}

export const IconSelectorPopup = forwardRef<HTMLDivElement, IconSelectorPopupProps>(function IconSelectorPopup(
  { anchorElement, onSelect, onClose },
  ref,
) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const parentRef = useRef<HTMLDivElement>(null)

  // Get all icon names
  const allIcons = useMemo(() => {
    return Object.keys(LucideIcons).filter((key) => key !== "createLucideIcon" && key !== "default")
  }, [])

  // Filter icons based on search and categories
  const filteredIcons = useMemo(() => {
    let icons = allIcons

    // Filter by search query
    if (searchQuery) {
      icons = icons.filter((name) => name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      icons = icons.filter((name) => {
        const iconCategories = getIconCategory(name)
        return selectedCategories.some((cat) => iconCategories.includes(cat))
      })
    }

    return icons
  }, [allIcons, searchQuery, selectedCategories])

  // Calculate position
  useEffect(() => {
    const updatePosition = () => {
      const rect = anchorElement.getBoundingClientRect()
      const popupWidth = 400
      const popupHeight = 500

      let left = rect.left
      let top = rect.bottom + 8

      // Adjust if popup goes off screen
      if (left + popupWidth > window.innerWidth) {
        left = window.innerWidth - popupWidth - 16
      }

      if (top + popupHeight > window.innerHeight) {
        top = rect.top - popupHeight - 8
      }

      setPosition({ top, left })
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition)

    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition)
    }
  }, [anchorElement])

  // Virtualizer for icon grid
  const rowVirtualizer = useVirtualizer({
    count: Math.ceil(filteredIcons.length / 6),
    getScrollElement: () => parentRef.current,
    estimateSize: () => 56,
    overscan: 5,
  })

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const clearCategories = () => {
    setSelectedCategories([])
  }

  useClickOutside(ref, () => {
    onClose()
  })

  return createPortal(
    <div
      ref={ref}
      className="fixed z-50 w-[400px] bg-black/80 backdrop-blur-sm border border-border border-black/90 rounded-lg shadow-xl"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div className="p-3 border-b border-border">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search icons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-background text-foreground border-2 border-black/90 bg-black/80"
            autoFocus
          />
        </div>

        {/* Category filters */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-muted-foreground">Categories:</span>
          {selectedCategories.length > 0 && (
            <button onClick={clearCategories} className="text-xs text-primary hover:underline">
              Clear all
            </button>
          )}
        </div>
        <ScrollArea className="h-20">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((category) => (
              <Badge
                key={category}
                variant={selectedCategories.includes(category) ? "default" : "outline"}
                className="cursor-pointer text-xs text-white"
                onClick={() => toggleCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Virtualized icon grid */}
      <div ref={parentRef} className="h-[320px] overflow-auto p-3">
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const startIndex = virtualRow.index * 6
            const rowIcons = filteredIcons.slice(startIndex, startIndex + 6)

            return (
              <div
                key={virtualRow.key}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <div className="grid grid-cols-6 gap-2">
                  {rowIcons.map((iconName) => {
                    const IconComponent = (LucideIcons as any)[iconName]
                    return (
                      <div
                        key={iconName}
                        onClick={() => onSelect(iconName)}
                        className="flex items-center justify-center h-12 w-12 rounded hover:bg-accent transition-colors"
                        title={iconName}
                      >
                        <IconComponent size={24} className="text-popover-foreground" />
                       
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-2 border-t border-border text-center text-xs text-muted-foreground">
        {filteredIcons.length} icons
      </div>
    </div>,
    document.body,
  )
})
