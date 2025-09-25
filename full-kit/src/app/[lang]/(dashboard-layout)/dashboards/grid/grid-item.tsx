"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { X, Maximize2, Minimize2, Plus, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Tab {
  id: string
  title: string
  content: {
    type: string
    data: any
  } | null
}

interface GridItemProps {
  id: string
  title: string
  onRemove: () => void
  onTitleChange: (newTitle: string) => void
  onMaximize?: () => void
  onMinimize?: () => void
}

export default function GridItem({ id, title, onRemove, onTitleChange, onMaximize, onMinimize }: GridItemProps) {
  const [isHeaderVisible, setIsHeaderVisible] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)
  const [tabs, setTabs] = useState<Tab[]>([{ id: "1", title: "Home", content: null }])
  const [activeTabId, setActiveTabId] = useState("1")
  const [isAddingTab, setIsAddingTab] = useState(false)
  const [newTabTitle, setNewTabTitle] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)
  const newTabInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isAddingTab && newTabInputRef.current) {
      newTabInputRef.current.focus()
    }
  }, [isAddingTab])

  const handleTitleChange = () => {
    onTitleChange(editedTitle)
    setIsEditing(false)
  }

  const handleAddTab = () => {
    setIsAddingTab(true)
  }

  const handleNewTabSubmit = () => {
    if (newTabTitle.trim()) {
      const newTabId = `tab-${Date.now()}`
      setTabs([...tabs, { id: newTabId, title: newTabTitle, content: null }])
      setActiveTabId(newTabId)
      setNewTabTitle("")
    }
    setIsAddingTab(false)
  }

  const handleTabClick = (tabId: string) => {
    setActiveTabId(tabId)
  }

  const handleTabRemove = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (tabs.length > 1) {
      const newTabs = tabs.filter((tab) => tab.id !== tabId)
      setTabs(newTabs)
      if (activeTabId === tabId) {
        setActiveTabId(newTabs[0].id)
      }
    }
  }

  const handleTabRename = (tabId: string) => {
    const newTitle = prompt("Enter new tab name:", tabs.find((tab) => tab.id === tabId)?.title)
    if (newTitle) {
      setTabs(tabs.map((tab) => (tab.id === tabId ? { ...tab, title: newTitle } : tab)))
    }
  }

  const handleAddContent = (type: string) => {
    setTabs(
      tabs.map((tab) =>
        tab.id === activeTabId
          ? {
              ...tab,
              content: {
                type,
                data: type === "youtube" ? "https://www.youtube.com/embed/dQw4w9WgXcQ" : null,
              },
            }
          : tab,
      ),
    )
  }

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0]

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col h-full overflow-hidden bg-white border-2 border-gray-200 rounded shadow-md dark:bg-gray-800 dark:border-gray-700"
      onMouseEnter={() => setIsHeaderVisible(true)}
      onMouseLeave={() => setIsHeaderVisible(false)}
    >
      {/* Header Section - overlay on hover */}
      <div
        className={`grid-item-header absolute top-0 left-0 right-0 z-20 transition-opacity duration-200 ${
          isHeaderVisible ? "opacity-100" : "opacity-0"
        } bg-white/95 dark:bg-gray-800/95 shadow-md`}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between p-2 bg-gray-100 border-b dark:bg-gray-700 dark:border-gray-600">
          {isEditing ? (
            <Input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleTitleChange}
              onKeyPress={(e) => e.key === "Enter" && handleTitleChange()}
              autoFocus
              className="flex-grow h-6 mr-2 text-sm"
            />
          ) : (
            <h3 className="flex-grow mr-2 text-sm font-medium cursor-pointer" onClick={() => setIsEditing(true)}>
              {title}
            </h3>
          )}
          <div className="flex space-x-1">
            <button
              onClick={onMinimize}
              className="p-1 text-gray-500 rounded hover:text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-600"
            >
              <Minimize2 size={14} />
            </button>
            <button
              onClick={onMaximize}
              className="p-1 text-gray-500 rounded hover:text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-600"
            >
              <Maximize2 size={14} />
            </button>
            <button
              onClick={onRemove}
              className="p-1 text-gray-500 rounded hover:text-red-500 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-red-400 dark:hover:bg-gray-600"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center overflow-x-auto border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`flex items-center px-3 py-1 text-xs border-r cursor-pointer ${
                activeTabId === tab.id
                  ? "bg-white font-medium dark:bg-gray-700"
                  : "bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
              } dark:border-gray-700`}
              onClick={() => handleTabClick(tab.id)}
            >
              <span className="mr-2 truncate max-w-[100px]">{tab.title}</span>
              <button
                onClick={(e) => handleTabRemove(tab.id, e)}
                className="text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
              >
                <X size={12} />
              </button>
            </div>
          ))}

          {isAddingTab ? (
            <div className="flex items-center px-3 py-1 bg-white dark:bg-gray-700">
              <Input
                ref={newTabInputRef}
                value={newTabTitle}
                onChange={(e) => setNewTabTitle(e.target.value)}
                onBlur={handleNewTabSubmit}
                onKeyPress={(e) => e.key === "Enter" && handleNewTabSubmit()}
                className="w-24 h-5 text-xs"
                placeholder="Tab name"
              />
            </div>
          ) : (
            <button
              onClick={handleAddTab}
              className="px-2 py-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
            >
              <Plus size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Main Content Section - now takes full height */}
      <div className="flex-grow h-full overflow-auto">
        {activeTab.content ? (
          <div className="h-full">
            {activeTab.content.type === "youtube" && (
              <iframe
                className="w-full h-full"
                src={activeTab.content.data}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full border-2 border-gray-300 border-dashed rounded-lg dark:border-gray-600">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full">
                  <Plus size={24} className="text-gray-400 dark:text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleAddContent("youtube")}>
                  <Youtube className="w-4 h-4 mr-2" />
                  <span>YouTube Video</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleAddContent("text")}>
                  <span className="w-4 h-4 mr-2">T</span>
                  <span>Text Editor</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleAddContent("chart")}>
                  <span className="w-4 h-4 mr-2">📊</span>
                  <span>Chart</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  )
}
