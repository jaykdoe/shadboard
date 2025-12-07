"use client"

import { useState, useEffect, forwardRef } from "react"
import { createPortal } from "react-dom"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/app/[lang]/(dashboard-layout)/apps/menu-builder/components/ui/switch"
import SwitchSquare from "@/app/[lang]/(dashboard-layout)/apps/menu-builder/components/ui/switch-2"
import { Label } from "@/components/ui/label"
import useClickOutside from '@/hooks/useClickOutside'

const PRESET_COLORS = [
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#d946ef",
  "#ec4899",
  "#f43f5e",
  "#64748b",
  "#000000",
  "#FFFFFF",
]

const RGBA_COLORS = [
"rgba(239, 68, 68, 1)",
"rgba(249, 115, 22, 1)",
"rgba(245, 158, 11, 1)",
"rgba(234, 179, 8, 1)",
"rgba(132, 204, 22, 1)",
"rgba(34, 197, 94, 1)",
"rgba(16, 185, 129, 1)",
"rgba(20, 184, 166, 1)",
"rgba(6, 182, 212, 1)",
"rgba(14, 165, 233, 1)",
"rgba(59, 130, 246, 1)",
"rgba(99, 102, 241, 1)",
"rgba(139, 92, 246, 1)",
"rgba(168, 85, 247, 1)",
"rgba(217, 70, 239, 1)",
"rgba(236, 72, 153, 1)",
"rgba(244, 63, 94, 1)",
"rgba(100, 116, 139, 1)",
"rgba(0, 0, 0, 1)",
"rgba(255, 255, 255, 1)"
]
interface ColorSettings {
  fillColor: string
  fillEnabled: boolean
  strokeColor: string
  strokeWidth: number
  strokeEnabled: boolean
  strokeTransparency: number
  fillTransparency: number
}

interface ColorPickerPopupProps {
  currentSettings: ColorSettings
  anchorElement: HTMLElement
  onSelect: (settings: ColorSettings) => void
  onClose: () => void
}

export const ColorPickerPopup = forwardRef<HTMLDivElement, ColorPickerPopupProps>(function ColorPickerPopup(
  { currentSettings, anchorElement, onSelect, onClose },
  ref,
) {
  const [fillColor, setFillColor] = useState(currentSettings.fillColor)
  const [fillEnabled, setFillEnabled] = useState(currentSettings.fillEnabled)
  const [strokeColor, setStrokeColor] = useState(currentSettings.strokeColor)
  const [strokeWidth, setStrokeWidth] = useState(currentSettings.strokeWidth)
  const [strokeEnabled, setStrokeEnabled] = useState(currentSettings.strokeEnabled)
  const [strokeTransparency, setStrokeTransparency] = useState(currentSettings.strokeTransparency)
  const [fillTransparency, setFillTransparency] = useState(currentSettings.fillTransparency)

  const [position, setPosition] = useState({ top: 0, left: 0 })

  // Calculate position
  useEffect(() => {
    const updatePosition = () => {
      const rect = anchorElement.getBoundingClientRect()
      const popupWidth = 280
      const popupHeight = 350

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

  const handleApply = () => {
    onSelect({
      fillColor,
      fillEnabled,
      strokeColor,
      strokeWidth,
      strokeEnabled,
      strokeTransparency,
      fillTransparency,
    })
  }

  const ColorPicker = ({
    color,
    onColorChange,
    onPresetSelect,
  }: {
    color: string
    onColorChange: (color: string) => void
    onPresetSelect: (color: string) => void
  }) => (
    <>
      <div className="mb-3">
        <label className="text-xs text-muted-foreground mb-2 block">Preset Colors</label>
        <div className="grid grid-cols-5 gap-2">
          {PRESET_COLORS.map((presetColor) => (
            <button
              key={presetColor}
              onClick={() => onPresetSelect(presetColor)}
              className="w-8 h-8 rounded-xl border-2 border-border border-black/80 hover:scale-110 transition-transform"
              style={{ backgroundColor: presetColor, opacity: (100 - (activeTab === 'fill' ? fillTransparency : strokeTransparency))/100 }}
              title={presetColor}
            />
          ))}
        </div>
      </div>
      <div>
        <label className="text-xs text-muted-foreground mb-2 block">Custom Color</label>
        <div className="flex gap-2">
          <Input
            type="color"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            className="w-12 h-10 p-1 cursor-pointer border-2 border-black/90 bg-black/80"
            // style={{ backgroundColor: fillColor  }}
          />
          <Input
            type="text"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            placeholder="#000000"
            className="flex-1 font-mono text-sm border-2 border-black/90 bg-black/80"
          />
        </div>
      </div>
    </>
  )

  const [activeTab, setActiveTab] = useState<'fill' | 'stroke'>('fill');
  
  const onTabChange = (value: 'fill' | 'stroke') => {
    setActiveTab(value);
  }

  useClickOutside(ref as React.RefObject<HTMLDivElement>, () => {
    onClose();
  });

  return createPortal(
    <div
      ref={ref}
      className="fixed z-50 w-[280px] bg-black/80 backdrop-blur-sm border border-border border-black rounded-lg shadow-xl p-3"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <Tabs defaultValue="fill" value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-3 data-[state=active]:bg-black/80 data-[state=active]:text-primary-foreground data-[state=active]:border-black/80 data-[state=active]:rounded-xl data-[state=active]:hover:bg-black/80 data-[state=active]:hover:text-primary-foreground rounded-xl">
          <TabsTrigger 
          value="fill"
          className="data-[state=active]:bg-black/80 data-[state=active]:text-primary-foreground data-[state=active]:border-black/80 data-[state=active]:rounded-xl data-[state=active]:hover:bg-black/80 data-[state=active]:hover:text-primary-foreground rounded-xl hover:bg-black/80 hover:text-primary-foreground">
            Fill
          </TabsTrigger>
          <TabsTrigger
          value="stroke"
          className="data-[state=active]:bg-black/80 data-[state=active]:text-primary-foreground data-[state=active]:border-black/80 data-[state=active]:rounded-xl data-[state=active]:hover:bg-black/80 data-[state=active]:hover:text-primary-foreground rounded-xl hover:bg-black/80 hover:text-primary-foreground">
            Stroke
          </TabsTrigger>
        </TabsList>

        <TabsContent value="fill" className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="fill-enabled" className="text-sm">
              Enable Fill
            </Label>
            <SwitchSquare
            id="fill-enabled"
            checked={fillEnabled}
            onCheckedChange={() => setFillEnabled(!fillEnabled)}
            className="active:ring-0 data-[state=checked]:bg-emerald-500/30 data-[state=checked]:border-emerald-500 data-[state=unchecked]:bg-rose-700/30 data-[state=unchecked]:border-rose-500" />
          </div>

          <div className={fillEnabled ? "" : "opacity-50 pointer-events-none"}>
            <div>
                <Label htmlFor="stroke-width" className="text-xs text-muted-foreground mb-2 block">
                  Fill Transparency: {fillTransparency}%
                </Label>
                <Slider
                  id="fill-transparency"
                  min={0}
                  max={100}
                  step={1}
                  value={[fillTransparency]}
                  onValueChange={(value) => setFillTransparency(value[0])}
                  className="w-full"
                />
            </div>
            <ColorPicker color={fillColor} onColorChange={setFillColor} onPresetSelect={setFillColor} />
          </div>
        </TabsContent>

        <TabsContent value="stroke" className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="stroke-enabled" className="text-sm">
              Enable Stroke
            </Label>
            <SwitchSquare
            id="stroke-enabled"
            checked={strokeEnabled}
            onCheckedChange={() => setStrokeEnabled(!strokeEnabled)}
            className="active:ring-0 data-[state=checked]:bg-emerald-500/30 data-[state=checked]:border-emerald-500 data-[state=unchecked]:bg-rose-700/30 data-[state=unchecked]:border-rose-500" />
          </div>

          <div className={strokeEnabled ? "space-y-3" : "opacity-50 pointer-events-none space-y-3"}>
            <div>
              <Label htmlFor="stroke-width" className="text-xs text-muted-foreground mb-2 block">
                Stroke Width: {strokeWidth}px
              </Label>
              <Slider
                id="stroke-width"
                min={1}
                max={8}
                step={0.5}
                value={[strokeWidth]}
                onValueChange={(value) => setStrokeWidth(value[0])}
                className="w-full"
              />
            </div>
            <div>
              <Label htmlFor="stroke-width" className="text-xs text-muted-foreground mb-2 block">
                Stroke Transparency: {strokeTransparency}%
              </Label>
              <Slider
                id="stroke-transparency"
                min={0}
                max={100}
                step={1}
                value={[strokeTransparency]}
                onValueChange={(value) => setStrokeTransparency(value[0])}
                className="w-full"
              />
            </div>
            <ColorPicker color={strokeColor} onColorChange={setStrokeColor} onPresetSelect={setStrokeColor} />
          </div>
        </TabsContent>
      </Tabs>

      <button
        onClick={handleApply}
        className="w-full mt-3 px-3 py-2 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 transition-colors"
      >
        Apply
      </button>
    </div>,
    document.body,
  )
})
