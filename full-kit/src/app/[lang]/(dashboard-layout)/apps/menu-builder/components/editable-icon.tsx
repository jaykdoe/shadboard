"use client"

import { useState, useRef, useEffect } from "react"
import * as LucideIcons from "lucide-react"
import { Pencil, Palette, Trash2 } from "lucide-react"
import { IconSelectorPopup } from "./icon-selector-popup"
import { ColorPickerPopup } from "./color-picker-popup"

interface ColorSettings {
  fillColor: string
  fillEnabled: boolean
  strokeColor: string
  strokeWidth: number
  strokeEnabled: boolean
}

interface EditableIconProps {
  iconName: string
  colorSettings: ColorSettings
  size?: number
  onIconChange: (newIconName: string) => void
  onColorChange: (newSettings: ColorSettings) => void
  onDelete: () => void
}

export function EditableIcon({
  iconName,
  colorSettings,
  size = 48,
  onIconChange,
  onColorChange,
  onDelete,
}: EditableIconProps) {
  const [isEditable, setIsEditable] = useState(false)
  const [showIconSelector, setShowIconSelector] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const iconButtonRef = useRef<HTMLButtonElement>(null)
  const colorButtonRef = useRef<HTMLButtonElement>(null)
  const iconSelectorRef = useRef<HTMLDivElement>(null)
  const colorPickerRef = useRef<HTMLDivElement>(null)

  const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle

  let timeout

  function handleMouseLeave() {
    timeout = setTimeout(() => {
      setIsHovering(false)
    }, 500)
  }

  const handleMouseHover = () => {
    setIsHovering(true)
    clearTimeout(timeout)
  }

  const handleDoubleClick = () => {
    setIsEditable(true)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node

      const isInsideContainer = containerRef.current?.contains(target)
      const isInsideIconSelector = iconSelectorRef.current?.contains(target)
      const isInsideColorPicker = colorPickerRef.current?.contains(target)

      if (!isInsideContainer && !isInsideIconSelector && !isInsideColorPicker) {
        setIsEditable(false)
        setShowIconSelector(false)
        setShowColorPicker(false)
      }
    }

    if (isEditable) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isEditable])

  const handleIconSelect = (newIconName: string) => {
    onIconChange(newIconName)
    setShowIconSelector(false)
    setIsEditable(false)
  }

  const handleColorSelect = (newSettings: ColorSettings) => {
    onColorChange(newSettings)
    setShowColorPicker(false)
  }

  const handleDeleteClick = () => {
    onDelete()
  }

  return (
    <div
      ref={containerRef}
      className="relative inline-block bg-transparent"
      style={{
        padding: `${size * 0.5}px`,
      }}
      onMouseEnter={() => handleMouseHover()}
      onMouseLeave={() => handleMouseLeave()}
    >
      <div
        onDoubleClick={handleDoubleClick}
        className={`cursor-pointer bg-transparent rounded-lg transition-transform ${isEditable ? "animate-wiggle" : ""}`}
      >
        <IconComponent
          size={size}
          fill={colorSettings.fillEnabled ? colorSettings.fillColor : "transparent"}
          stroke={colorSettings.strokeEnabled ? colorSettings.strokeColor : "transparent"}
          strokeWidth={colorSettings.strokeEnabled ? colorSettings.strokeWidth : 0}
        />
      </div>

      {isEditable && isHovering && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-1 bg-popover border border-border rounded-md p-1 shadow-lg">
          <button
            ref={iconButtonRef}
            onClick={() => {
              setShowIconSelector(true)
              setShowColorPicker(false)
            }}
            className="p-1.5 hover:bg-accent rounded transition-colors"
            title="Change icon"
          >
            <Pencil size={16} className="text-popover-foreground" />
          </button>
          <button
            ref={colorButtonRef}
            onClick={() => {
              setShowColorPicker(true)
              setShowIconSelector(false)
            }}
            className="p-1.5 hover:bg-accent rounded transition-colors"
            title="Change color"
          >
            <Palette size={16} className="text-popover-foreground" />
          </button>
          <button
            onClick={handleDeleteClick}
            className="p-1.5 hover:bg-destructive/10 rounded transition-colors"
            title="Delete icon"
          >
            <Trash2 size={16} className="text-destructive" />
          </button>
        </div>
      )}

      {showIconSelector && iconButtonRef.current && (
        <IconSelectorPopup
          ref={iconSelectorRef}
          anchorElement={iconButtonRef.current}
          onSelect={handleIconSelect}
          onClose={() => setShowIconSelector(false)}
        />
      )}

      {showColorPicker && colorButtonRef.current && (
        <ColorPickerPopup
          ref={colorPickerRef}
          currentSettings={colorSettings}
          anchorElement={colorButtonRef.current}
          onSelect={handleColorSelect}
          onClose={() => setShowColorPicker(false)}
        />
      )}
    </div>
  )
}
