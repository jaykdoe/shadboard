"use client"

import { useState, useRef, useEffect } from "react"
import * as LucideIcons from "lucide-react"
import { Pencil, Palette, Trash2, FolderOpen, FolderClosed } from "lucide-react"
import { IconSelectorPopup } from "./icon-selector-popup"
import { ColorPickerPopup } from "./color-picker-popup"
import { Button } from "./ui/button"

interface ColorSettings {
  fillColor: string
  fillEnabled: boolean
  strokeColor: string
  strokeWidth: number
  strokeEnabled: boolean
}

interface IconState {
  iconName: string
  colorSettings: ColorSettings
}

interface StatefulEditableIconProps {
  openState: IconState
  closedState: IconState
  size?: number
  onOpenStateChange: (newState: IconState) => void
  onClosedStateChange: (newState: IconState) => void
  onDelete: () => void
}

export function StatefulEditableIcon({
  openState,
  closedState,
  size = 48,
  onOpenStateChange,
  onClosedStateChange,
  onDelete,
}: StatefulEditableIconProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isEditable, setIsEditable] = useState(false)
  const [showIconSelector, setShowIconSelector] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [editingState, setEditingState] = useState<"open" | "closed">("open")
  const [isHovering, setIsHovering] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const openIconButtonRef = useRef<HTMLButtonElement>(null)
  const closedIconButtonRef = useRef<HTMLButtonElement>(null)
  const openColorButtonRef = useRef<HTMLButtonElement>(null)
  const closedColorButtonRef = useRef<HTMLButtonElement>(null)
  const iconSelectorRef = useRef<HTMLDivElement>(null)
  const colorPickerRef = useRef<HTMLDivElement>(null)

  const currentState = isOpen ? openState : closedState
  const IconComponent = (LucideIcons as any)[currentState.iconName] || LucideIcons.HelpCircle

  let timeout: NodeJS.Timeout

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

  const handleIconSelect = (newIconName: string, state: "open" | "closed") => {
    if (state === "open") {
      onOpenStateChange({ ...openState, iconName: newIconName })
    } else {
      onClosedStateChange({ ...closedState, iconName: newIconName })
    }
    setShowIconSelector(false)
  }

  const handleColorSelect = (newSettings: ColorSettings, state: "open" | "closed") => {
    if (state === "open") {
      onOpenStateChange({ ...openState, colorSettings: newSettings })
    } else {
      onClosedStateChange({ ...closedState, colorSettings: newSettings })
    }
    setShowColorPicker(false)
  }

  const handleDeleteClick = () => {
    onDelete()
  }

  return (
    <div className="relative inline-block">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="sm"
        className="absolute -top-12 left-1/2 -translate-x-1/2 gap-2"
      >
        {isOpen ? <FolderOpen size={16} /> : <FolderClosed size={16} />}
        {isOpen ? "Open" : "Closed"}
      </Button>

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
            fill={currentState.colorSettings.fillEnabled ? currentState.colorSettings.fillColor : "transparent"}
            stroke={currentState.colorSettings.strokeEnabled ? currentState.colorSettings.strokeColor : "transparent"}
            strokeWidth={currentState.colorSettings.strokeEnabled ? currentState.colorSettings.strokeWidth : 0}
          />
        </div>

        {isEditable && isHovering && (
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-popover border border-border rounded-md p-2 shadow-lg min-w-[280px]">
            {/* Open State Controls */}
            <div className="mb-2 pb-2 border-b border-border">
              <div className="text-xs text-muted-foreground mb-1 font-medium">Open State</div>
              <div className="flex gap-1">
                <button
                  ref={openIconButtonRef}
                  onClick={() => {
                    setEditingState("open")
                    setShowIconSelector(true)
                    setShowColorPicker(false)
                  }}
                  className="p-1.5 hover:bg-accent rounded transition-colors"
                  title="Change open icon"
                >
                  <Pencil size={16} className="text-popover-foreground" />
                </button>
                <button
                  ref={openColorButtonRef}
                  onClick={() => {
                    setEditingState("open")
                    setShowColorPicker(true)
                    setShowIconSelector(false)
                  }}
                  className="p-1.5 hover:bg-accent rounded transition-colors"
                  title="Change open color"
                >
                  <Palette size={16} className="text-popover-foreground" />
                </button>
                <div className="flex-1 flex items-center justify-center text-xs text-muted-foreground">
                  {openState.iconName}
                </div>
              </div>
            </div>

            {/* Closed State Controls */}
            <div className="mb-2">
              <div className="text-xs text-muted-foreground mb-1 font-medium">Closed State</div>
              <div className="flex gap-1">
                <button
                  ref={closedIconButtonRef}
                  onClick={() => {
                    setEditingState("closed")
                    setShowIconSelector(true)
                    setShowColorPicker(false)
                  }}
                  className="p-1.5 hover:bg-accent rounded transition-colors"
                  title="Change closed icon"
                >
                  <Pencil size={16} className="text-popover-foreground" />
                </button>
                <button
                  ref={closedColorButtonRef}
                  onClick={() => {
                    setEditingState("closed")
                    setShowColorPicker(true)
                    setShowIconSelector(false)
                  }}
                  className="p-1.5 hover:bg-accent rounded transition-colors"
                  title="Change closed color"
                >
                  <Palette size={16} className="text-popover-foreground" />
                </button>
                <div className="flex-1 flex items-center justify-center text-xs text-muted-foreground">
                  {closedState.iconName}
                </div>
              </div>
            </div>

            {/* Delete Button */}
            <button
              onClick={handleDeleteClick}
              className="w-full p-1.5 hover:bg-destructive/10 rounded transition-colors flex items-center justify-center gap-2"
              title="Delete icon"
            >
              <Trash2 size={16} className="text-destructive" />
              <span className="text-xs text-destructive">Delete</span>
            </button>
          </div>
        )}

        {showIconSelector && (
          <IconSelectorPopup
            ref={iconSelectorRef}
            anchorElement={editingState === "open" ? openIconButtonRef.current! : closedIconButtonRef.current!}
            onSelect={(iconName) => handleIconSelect(iconName, editingState)}
            onClose={() => setShowIconSelector(false)}
          />
        )}

        {showColorPicker && (
          <ColorPickerPopup
            ref={colorPickerRef}
            currentSettings={editingState === "open" ? openState.colorSettings : closedState.colorSettings}
            anchorElement={editingState === "open" ? openColorButtonRef.current! : closedColorButtonRef.current!}
            onSelect={(settings) => handleColorSelect(settings, editingState)}
            onClose={() => setShowColorPicker(false)}
          />
        )}
      </div>
    </div>
  )
}
