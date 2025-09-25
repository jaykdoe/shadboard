"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import CreateBookmarkForm from "./CreateBookmarkForm"
import IconSelector from "./IconSelector"
import BookmarkDesigner from "./BookmarkDesigner"
import { addBookmark } from "@/app/redux/slice/bookmark.slice"
type BookmarkData = {
  url: string
  title: string
  description: string
  category: string
  tags: string[]
  icon: string
  style: {
    iconColor: string
    iconSize: number
    iconTransparency: number
    iconStroke: number
    iconStrokeColor: string
    iconStrokeTransparency: number
    backgroundColor: string
    backgroundTransparency: number
    backgroundShape: string
    backgroundSize: number
    iconPositionX: number
    iconPositionY: number
    borderRadius: {
      topLeft: number
      topRight: number
      bottomLeft: number
      bottomRight: number
    }
    border: {
      width: number
      style: string
      transparency: number
      color: string
    }
    outline: {
      width: number
      style: string
      transparency: number
      color: string
    }
    gradient: {
      enabled: boolean
      colors: string[]
      type: string
      size: number
    }
    pattern: {
      enabled: boolean
      type: string
      color: string
      transparency: number
      size: number
    }
    filters: {
      blur: number
      brightness: number
      contrast: number
      saturate: number
    }
  }
}

export default function BookmarkStepper( onAddBookmark?: (bookmark: BookmarkData) => void) {
  const [currentStep, setCurrentStep] = useState(1)
  const [bookmarkData, setBookmarkData] = useState<BookmarkData>({
    url: "",
    title: "",
    description: "",
    category: "",
    tags: [],
    icon: "",
    style: {
      iconColor: "#000000",
      iconSize: 50,
      iconTransparency: 0,
      iconStroke: 2,
      iconStrokeColor: "#000000",
      iconStrokeTransparency: 0,
      backgroundColor: "#ffffff",
      backgroundTransparency: 100,
      backgroundShape: "circle",
      backgroundSize: 100,
      iconPositionX: 0,
      iconPositionY: 0,
      borderRadius: {
        topLeft: 0,
        topRight: 0,
        bottomLeft: 0,
        bottomRight: 0,
      },
      border: {
        width: 0,
        style: "solid",
        transparency: 0,
        color: "#000000",
      },
      outline: {
        width: 10,
        style: "solid",
        transparency: 0,
        color: "#000000",
      },
      gradient: {
        enabled: false,
        colors: ["#ff0000", "#00ff00", "#0000ff"],
        type: "linear",
        size: 100,
      },
      pattern: {
        enabled: false,
        type: "dots",
        color: "#000000",
        transparency: 50,
        size: 20,
      },
      filters: {
        blur: 0,
        brightness: 100,
        contrast: 200,
        saturate: 100,
      },
    },
  })

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 3))
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const updateBookmarkData = (newData: Partial<BookmarkData>) => {
    setBookmarkData((prev) => ({ ...prev, ...newData }))
  }

  type BookmarkStepperProps = {
  onAddBookmark?: (bookmark: BookmarkData) => void
}

const handleAddBookmark = () => {
    if (onAddBookmark) {
      onAddBookmark(bookmarkData)
      setCurrentStep(1)
      setBookmarkData(/* reset to initial state as above */)
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <div className="mb-4 flex justify-between">
          {[1, 2, 3].map((step) => (
            <div key={step} className={`w-1/3 h-2 ${step <= currentStep ? "bg-primary" : "bg-gray-200"}`} />
          ))}
        </div>
        {currentStep === 1 && (
          <CreateBookmarkForm bookmarkData={bookmarkData} updateBookmarkData={updateBookmarkData} />
        )}
        {currentStep === 2 && (
          <IconSelector
            selectedIcon={{ iconName: bookmarkData.icon }}
            onSelectIcon={(icon) => updateBookmarkData({ icon })}
            icon={bookmarkData.icon}
          />
        )}
        {currentStep === 3 && <BookmarkDesigner bookmarkData={bookmarkData} updateBookmarkData={updateBookmarkData} />}
        <div className="mt-6 flex justify-between">
          <Button onClick={handlePrevious} disabled={currentStep === 1}>
            Previous
          </Button>
           {currentStep < 3 ? (
            <Button onClick={handleNext} disabled={currentStep === 3}>
              Next
            </Button>
          ) : (
            <Button onClick={addBookmark}>
              Add Bookmark
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
