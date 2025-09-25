"use client"

import type React from "react"

import { Settings, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
// import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import DiamondSlider from "@/components/ui/slider/diamond-slider"
// import { Input } from "@/components/ui/input-aceternity"
import { NumericScrubber } from "@/components/ui/number-scrubber";
import NumberFlow from '@number-flow/react'

interface ColumnAdjusterProps {
  columns: number
  onColumnsChange: (columns: number) => void
  minColumns?: number
  maxColumns?: number
}

export function ColumnAdjuster({ columns, onColumnsChange, minColumns = 8, maxColumns = 300 }: ColumnAdjusterProps) {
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
      <PopoverContent className="w-80 bg-zinc-300 text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">Grid Columns</h4>
          <p className="text-sm text-muted-foreground">Adjust the number of columns in the grid.</p>
          <div className="flex items-center space-x-2">
            <Button className="bg-zinc-500 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200" variant="outline" size="icon" onClick={handleDecrement} disabled={value <= minColumns}>
              <Minus />
            </Button>
            {/* <Input
              type="number"
              value={value}
              onChange={(newValue: number) => {
                if (!isNaN(newValue) && newValue >= minColumns && newValue <= maxColumns) {
                  setValue(newValue)
                  onColumnsChange(newValue)
                }
              }}
              min={minColumns}
              max={maxColumns}
              className="w-20 bg-zinc-500 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200"
            /> */}
             <NumericScrubber
                id="colScrubber"
                value={value}
                // onChange={(value: number) => setColumns(value)}
                // onChange={(e) => setColumns(Number(e.target.value))}
                // onChange={(e) => handleColumnsChange(e)}
                onChange={handleInputChange}
                min = {minColumns}
                max = {maxColumns}
                step = {1}
                className="textarea-primary textarea textarea-bordered textarea-md w-full max-w-[200px]"
                scrubSensitivity = {0.5}
              />
            <Button className="bg-zinc-500 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200" variant="outline" size="icon" onClick={handleIncrement} disabled={value >= maxColumns}>
              <Plus />
            </Button>
          </div>
          <div className="inline-flex items-center w-full text-4xl">
            <span className="w-[25%]"><NumberFlow value={[value]} /></span>
           {/* {DiamondSlider([value], minColumns, maxColumns, 1, handleSliderChange)} */}
          <span className="w-[75%]"><Slider value={[value]} min={minColumns} max={maxColumns} step={1} onValueChange={handleSliderChange} /></span>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}