"use client"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState, useCallback } from "react"
import { useToast } from "@/components/ui/use-toast"

interface LayoutDrawerProps {
  currentLayout: any[]
  onLoadLayout: (layout: any[]) => void
}

export default function LayoutDrawer({ currentLayout, onLoadLayout }: LayoutDrawerProps) {
  const [layoutJson, setLayoutJson] = useState("")
  const { toast } = useToast()

  const handleSave = useCallback(() => {
    try {
      const jsonString = JSON.stringify(currentLayout, null, 2)
      setLayoutJson(jsonString)
      navigator.clipboard.writeText(jsonString)
      toast({
        title: "Layout Saved!",
        description: "Layout JSON copied to clipboard.",
      })
    } catch (error) {
      toast({
        title: "Error Saving Layout",
        description: "Could not convert layout to JSON.",
        variant: "destructive",
      })
      console.error("Error saving layout:", error)
    }
  }, [currentLayout, toast])

  const handleLoad = useCallback(() => {
    try {
      const parsedLayout = JSON.parse(layoutJson)
      onLoadLayout(parsedLayout)
      toast({
        title: "Layout Loaded!",
        description: "Grid layout has been updated.",
      })
    } catch (error) {
      toast({
        title: "Error Loading Layout",
        description: "Invalid JSON format. Please check your input.",
        variant: "destructive",
      })
      console.error("Error loading layout:", error)
    }
  }, [layoutJson, onLoadLayout, toast])

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Save/Load Layout</h2>
      <div className="grid gap-4">
        <div>
          <Label htmlFor="layout-json" className="mb-2 block">
            Current Layout JSON (Copy this)
          </Label>
          <Textarea
            id="layout-json"
            value={JSON.stringify(currentLayout, null, 2)}
            readOnly
            rows={10}
            className="font-mono text-xs"
          />
          <Button onClick={handleSave} className="mt-2 w-full">
            Copy Current Layout
          </Button>
        </div>
        <div>
          <Label htmlFor="load-layout-json" className="mb-2 block">
            Load Layout JSON (Paste here)
          </Label>
          <Textarea
            id="load-layout-json"
            placeholder="Paste your layout JSON here..."
            value={layoutJson}
            onChange={(e) => setLayoutJson(e.target.value)}
            rows={10}
            className="font-mono text-xs"
          />
          <Button onClick={handleLoad} className="mt-2 w-full">
            Load Layout
          </Button>
        </div>
      </div>
    </div>
  )
}
