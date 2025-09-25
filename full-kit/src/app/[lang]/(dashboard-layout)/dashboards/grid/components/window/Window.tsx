"use client"

import React from "react"
import { useState, useCallback } from "react"
import { useDraggable } from "@dnd-kit/core"
import { CSS } from "@dnd-kit/utilities"
import { X, Minus, Square, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WindowProps {
  id: string
  initialTitle: string
  onClose: (id: string) => void
  children: React.ReactNode
  style?: React.CSSProperties
}

export default function Window({ id, initialTitle, onClose, children, style = {} }: WindowProps) {
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [tabs, setTabs] = useState([{ id: "1", title: initialTitle }])
  const [activeTab, setActiveTab] = useState("1")

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `window-${id}`,
    disabled: isMaximized,
  })

  const handleMinimize = () => setIsMinimized(!isMinimized)
  const handleMaximize = () => setIsMaximized(!isMaximized)
  const handleClose = () => onClose(id)

  const addTab = () => {
    const newTab = { id: `${tabs.length + 1}`, title: "New Tab" }
    setTabs([...tabs, newTab])
    setActiveTab(newTab.id)
  }

  const updateTabTitle = useCallback(
    (tabId: string, newTitle: string) => {
      setTabs(tabs.map((tab) => (tab.id === tabId ? { ...tab, title: newTitle } : tab)))
    },
    [tabs],
  )

  const windowStyle = {
    ...style,
    transform: CSS.Translate.toString(transform),
    position: "absolute" as const,
    width: isMaximized ? "100%" : "500px",
    height: isMaximized ? "100%" : isMinimized ? "30px" : "300px",
    transition: "all 0.3s ease",
  }

  // If minimized, move to bottom of screen
  if (isMinimized) {
    windowStyle.top = "calc(100% - 30px)"
  }

  return (
    <div
      ref={setNodeRef}
      style={windowStyle}
      {...attributes}
      {...listeners}
      className="bg-gray-100 border border-gray-300 shadow-md rounded-t-lg overflow-hidden"
    >
      <TopBar
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        updateTabTitle={updateTabTitle}
        addTab={addTab}
        onMinimize={handleMinimize}
        onMaximize={handleMaximize}
        onClose={handleClose}
      />
      <div
        className={`bg-white p-4 overflow-auto transition-all duration-300 ease-in-out ${
          isMinimized ? "h-0" : "h-[calc(100%-30px)]"
        }`}
      >
        {isMinimized && (
          <div className="absolute bottom-full left-0 w-full bg-white p-2 border border-gray-300 rounded-t-lg shadow-md opacity-0 hover:opacity-100 transition-opacity duration-300">
            Preview Content
          </div>
        )}
        {children}
      </div>
    </div>
  )
}

interface TopBarProps {
  tabs: { id: string; title: string }[]
  activeTab: string
  setActiveTab: (id: string) => void
  updateTabTitle: (id: string, title: string) => void
  addTab: () => void
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
}

function TopBar({
  tabs,
  activeTab,
  setActiveTab,
  updateTabTitle,
  addTab,
  onMinimize,
  onMaximize,
  onClose,
}: TopBarProps) {
  return (
    <div className="bg-gray-200 h-8 flex items-center justify-between px-2">
      <div className="flex items-center space-x-2 overflow-x-auto flex-grow">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`flex items-center space-x-1 px-2 py-1 rounded-t-md cursor-pointer ${
              activeTab === tab.id ? "bg-white" : "bg-gray-100 hover:bg-gray-50"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <input
              type="text"
              value={tab.title}
              onChange={(e) => updateTabTitle(tab.id, e.target.value)}
              className="bg-transparent border-none focus:outline-none text-sm"
            />
          </div>
        ))}
        <Button variant="ghost" size="icon" onClick={addTab} className="h-6 w-6 min-w-6">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" onClick={onMinimize} className="h-6 w-6 min-w-6">
          <Minus className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onMaximize} className="h-6 w-6 min-w-6">
          <Square className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-6 w-6 min-w-6">
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

