"use client"

import type React from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import PinnedApps from "./PinnedApps"
import RecommendedApps from "./RecommendedApps"

interface StartMenuProps {
  onClose: () => void
}

const StartMenu: React.FC<StartMenuProps> = ({ onClose }) => {
  return (
    <div className="fixed bottom-12 left-0 w-[600px] bg-gray-800 bg-opacity-90 backdrop-blur-lg rounded-t-lg p-6 text-white">
      <Button variant="ghost" size="icon" onClick={onClose} className="absolute top-2 right-2">
        <X className="h-5 w-5" />
      </Button>
      <h2 className="text-xl font-semibold mb-4">Pinned</h2>
      <PinnedApps />
      <h2 className="text-xl font-semibold mt-6 mb-4">Recommended</h2>
      <RecommendedApps />
    </div>
  )
}

export default StartMenu

