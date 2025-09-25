"use client"

import type React from "react"

import { Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"

interface ColumnAdjusterProps {
  columns: number
  onColumnsChange: (columns: number) => void
  minColumns?: number
  maxColumns?: number
}

export function ColumnAdjuster({ columns, onColumnsChange, minColumns = 8, maxColumns = 128 }: ColumnAdjusterProps) {
  const [value, setValue] = useState(columns)

  // Sync with external columns prop
  useEffect(() => {
    setValue(columns)
  }, [columns])

  const handleSliderChange = (newValue: number[]) => {
    const updatedValue = newValue[0]
    setValue(updatedValue)
    onColumnsChange(updatedValue)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number.parseInt(e.target.value)
    if (!isNaN(newValue) && newValue >= minColumns && newValue <= maxColumns) {
      setValue(newValue)
      onColumnsChange(newValue)
    }
  }

  const handleIncrement = () => {
    if (value < maxColumns) {
      const newValue = value + 1
      setValue(newValue)
      onColumnsChange(newValue)
    }
  }

  const handleDecrement = () => {
    if (value > minColumns) {
      const newValue = value - 1
      setValue(newValue)
      onColumnsChange(newValue)
    }
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="w-8 h-8">
          <Settings className="w-4 h-4" />
          <span className="sr-only">Adjust grid columns</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">Grid Columns</h4>
          <p className="text-sm text-muted-foreground">Adjust the number of columns in the grid.</p>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon" onClick={handleDecrement} disabled={value <= minColumns}>
              -
            </Button>
            <Input
              type="number"
              value={value}
              onChange={handleInputChange}
              min={minColumns}
              max={maxColumns}
              className="w-20"
            />
            <Button variant="outline" size="icon" onClick={handleIncrement} disabled={value >= maxColumns}>
              +
            </Button>
          </div>
          <Slider value={[value]} min={minColumns} max={maxColumns} step={1} onValueChange={handleSliderChange} />
        </div>
      </PopoverContent>
    </Popover>
  )
}
