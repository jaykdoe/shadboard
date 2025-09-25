"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { X, Maximize2, Minimize2, Plus, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ThemeToggle } from "./theme-toggle"
import { ColumnAdjuster } from "./column-adjuster"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface GridItem {
  id: string
  x: number
  y: number
  w: number
  h: number
  title: string
  content?: {
    type: string
    data: any
  } | null
  tabs: {
    id: string
    title: string
    content: {
      type: string
      data: any
    } | null
  }[]
  activeTabId: string
}

interface MinimizedItem {
  id: string
  title: string
  item: GridItem
}

export default function SimpleGrid() {
  const [columns, setColumns] = useState(64)
  const [items, setItems] = useState<GridItem[]>([])
  const [nextId, setNextId] = useState(1)
  const [showGrid, setShowGrid] = useState(true)
  const [minimizedItems, setMinimizedItems] = useState<MinimizedItem[]>([])
  const [maximizedItem, setMaximizedItem] = useState<string | null>(null)
  const [previousItems, setPreviousItems] = useState<GridItem[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [draggedItem, setDraggedItem] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [layoutJson, setLayoutJson] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)
  const [cellSize, setCellSize] = useState(0)

  // Calculate cell size based on container width and columns
  useEffect(() => {
    const updateCellSize = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth
        setCellSize(containerWidth / columns)
      }
    }

    updateCellSize()
    window.addEventListener("resize", updateCellSize)
    return () => window.removeEventListener("resize", updateCellSize)
  }, [columns])

  // Add a new item
  const addItem = () => {
    const newItem: GridItem = {
      id: `n${nextId}`,
      x: (items.length * 2) % columns,
      y: Math.floor(items.length / (columns / 2)) * 4,
      w: 8,
      h: 4,
      title: `Component ${nextId}`,
      tabs: [{ id: "1", title: "Home", content: null }],
      activeTabId: "1",
    }
    setItems([...items, newItem])
    setNextId(nextId + 1)
  }

  // Remove an item
  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
    setMinimizedItems(minimizedItems.filter((item) => item.id !== id))
  }

  // Update item title
  const updateItemTitle = (id: string, newTitle: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, title: newTitle } : item)))
    setMinimizedItems(minimizedItems.map((item) => (item.id === id ? { ...item, title: newTitle } : item)))
  }

  // Maximize an item
  const handleMaximize = (id: string) => {
    if (maximizedItem !== id) {
      setPreviousItems(items)
      const itemToMaximize = items.find((item) => item.id === id)
      if (itemToMaximize) {
        setItems([{ ...itemToMaximize, x: 0, y: 0, w: columns, h: 20 }])
        setMaximizedItem(id)
      }
    } else {
      setItems(previousItems)
      setMaximizedItem(null)
    }
  }

  // Minimize an item
  const handleMinimize = (id: string) => {
    const itemToMinimize = items.find((item) => item.id === id)
    if (itemToMinimize) {
      setMinimizedItems([...minimizedItems, { id, title: itemToMinimize.title, item: itemToMinimize }])
      setItems(items.filter((item) => item.id !== id))
    }
  }

  // Restore a minimized item
  const handleRestore = (id: string) => {
    const itemToRestore = minimizedItems.find((item) => item.id === id)
    if (itemToRestore) {
      setItems([...items, itemToRestore.item])
      setMinimizedItems(minimizedItems.filter((item) => item.id !== id))
    }
  }

  // Handle mouse down on an item (start drag)
  const handleMouseDown = (e: React.MouseEvent, id: string) => {
    if (maximizedItem) return

    const item = items.find((item) => item.id === id)
    if (!item) return

    // Only start drag if clicking on the header
    const target = e.target as HTMLElement
    if (!target.closest(".grid-item-header")) return

    e.preventDefault()
    setIsDragging(true)
    setDraggedItem(id)

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  // Handle mouse move (drag)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !draggedItem || !containerRef.current) return

    const containerRect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - containerRect.left - dragOffset.x
    const y = e.clientY - containerRect.top - dragOffset.y

    // Convert to grid coordinates
    const gridX = Math.max(0, Math.min(Math.round(x / cellSize), columns - 8))
    const gridY = Math.max(0, Math.round(y / cellSize))

    setItems(items.map((item) => (item.id === draggedItem ? { ...item, x: gridX, y: gridY } : item)))
  }

  // Handle mouse up (end drag)
  const handleMouseUp = () => {
    setIsDragging(false)
    setDraggedItem(null)
  }

  // Handle tab operations
  const handleAddTab = (itemId: string) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          const newTabId = `tab-${Date.now()}`
          return {
            ...item,
            tabs: [...item.tabs, { id: newTabId, title: "New Tab", content: null }],
            activeTabId: newTabId,
          }
        }
        return item
      }),
    )
  }

  const handleTabClick = (itemId: string, tabId: string) => {
    setItems(items.map((item) => (item.id === itemId ? { ...item, activeTabId: tabId } : item)))
  }

  const handleTabRemove = (itemId: string, tabId: string) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId && item.tabs.length > 1) {
          const newTabs = item.tabs.filter((tab) => tab.id !== tabId)
          return {
            ...item,
            tabs: newTabs,
            activeTabId: item.activeTabId === tabId ? newTabs[0].id : item.activeTabId,
          }
        }
        return item
      }),
    )
  }

  const handleTabRename = (itemId: string, tabId: string, newTitle: string) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            tabs: item.tabs.map((tab) => (tab.id === tabId ? { ...tab, title: newTitle } : tab)),
          }
        }
        return item
      }),
    )
  }

  const handleAddContent = (itemId: string, tabId: string, contentType: string) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            tabs: item.tabs.map((tab) =>
              tab.id === tabId
                ? {
                    ...tab,
                    content: {
                      type: contentType,
                      data: contentType === "youtube" ? "https://www.youtube.com/embed/dQw4w9WgXcQ" : null,
                    },
                  }
                : tab,
            ),
          }
        }
        return item
      }),
    )
  }

  // Save and load layout
  const handleSaveLayout = () => {
    setLayoutJson(JSON.stringify(items, null, 2))
  }

  const handleLoadLayout = () => {
    try {
      const loadedItems = JSON.parse(layoutJson)
      setItems(loadedItems)
      setIsDrawerOpen(false)
    } catch (error) {
      console.error("Invalid JSON format", error)
      alert("Invalid JSON format. Please check your input.")
    }
  }

  // Handle column changes
  const handleColumnsChange = (newColumns: number) => {
    // Scale the layout to maintain proportions
    const scaleFactor = newColumns / columns

    const scaledItems = items.map((item) => ({
      ...item,
      x: Math.min(Math.floor(item.x * scaleFactor), newColumns - item.w),
      w: Math.min(item.w, newColumns),
    }))

    setColumns(newColumns)
    setItems(scaledItems)
  }

  return (
    <div className="h-full p-4">
      <div className="flex justify-between mb-4">
        <div className="flex space-x-2">
          <Button onClick={addItem}>Add Component</Button>
          <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <DrawerTrigger asChild>
              <Button variant="outline">Save/Load Layout</Button>
            </DrawerTrigger>
            <DrawerContent>
              <div className="flex flex-col h-full p-4">
                <h2 className="mb-4 text-lg font-semibold">Save/Load Layout</h2>
                <textarea
                  value={layoutJson}
                  onChange={(e) => setLayoutJson(e.target.value)}
                  placeholder="Paste your JSON layout here..."
                  className="flex-grow mb-4 p-2 border rounded min-h-[200px]"
                />
                <div className="flex justify-between">
                  <Button onClick={handleSaveLayout}>Save Current Layout</Button>
                  <Button onClick={handleLoadLayout}>Load Layout</Button>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
        <div className="flex items-center space-x-3">
          <ColumnAdjuster columns={columns} onColumnsChange={handleColumnsChange} />
          <ThemeToggle />
          <div className="flex items-center space-x-2">
            <Switch id="show-grid" checked={showGrid} onCheckedChange={setShowGrid} />
            <Label htmlFor="show-grid">Show Grid</Label>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className={`relative border border-gray-200 dark:border-gray-700 ${showGrid ? "bg-grid" : ""}`}
        style={{
          height: "calc(100vh - 100px)",
          backgroundSize: `${cellSize}px ${cellSize}px`,
          backgroundImage: showGrid
            ? "linear-gradient(to right, rgba(128, 128, 128, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(128, 128, 128, 0.1) 1px, transparent 1px)"
            : "none",
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {items.map((item) => {
          const activeTab = item.tabs.find((tab) => tab.id === item.activeTabId) || item.tabs[0]

          return (
            <div
              key={item.id}
              className={`absolute bg-white border-2 border-gray-200 rounded shadow-md flex flex-col overflow-hidden dark:bg-gray-800 dark:border-gray-700 ${
                isDragging && draggedItem === item.id ? "opacity-70" : ""
              }`}
              style={{
                left: `${item.x * cellSize}px`,
                top: `${item.y * cellSize}px`,
                width: `${item.w * cellSize}px`,
                height: `${item.h * cellSize}px`,
                transition: isDragging && draggedItem === item.id ? "none" : "all 0.2s",
              }}
              onMouseDown={(e) => handleMouseDown(e, item.id)}
            >
              {/* Grid Item Header */}
              <div className="grid-item-header">
                {/* Title bar */}
                <div className="flex items-center justify-between p-2 bg-gray-100 border-b dark:bg-gray-700 dark:border-gray-600">
                  <h3
                    className="flex-grow mr-2 text-sm font-medium cursor-pointer"
                    onClick={() => {
                      const newTitle = prompt("Enter new title:", item.title)
                      if (newTitle) updateItemTitle(item.id, newTitle)
                    }}
                  >
                    {item.title}
                  </h3>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => handleMinimize(item.id)}
                      className="p-1 text-gray-500 rounded hover:text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-600"
                    >
                      <Minimize2 size={14} />
                    </button>
                    <button
                      onClick={() => handleMaximize(item.id)}
                      className="p-1 text-gray-500 rounded hover:text-gray-700 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-gray-100 dark:hover:bg-gray-600"
                    >
                      <Maximize2 size={14} />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-gray-500 rounded hover:text-red-500 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-red-400 dark:hover:bg-gray-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center overflow-x-auto border-b bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
                  {item.tabs.map((tab) => (
                    <div
                      key={tab.id}
                      className={`flex items-center px-3 py-1 text-xs border-r cursor-pointer ${
                        item.activeTabId === tab.id
                          ? "bg-white font-medium dark:bg-gray-700"
                          : "bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700"
                      } dark:border-gray-700`}
                      onClick={() => handleTabClick(item.id, tab.id)}
                    >
                      <span
                        className="mr-2 truncate max-w-[100px]"
                        onDoubleClick={() => {
                          const newTitle = prompt("Enter new tab name:", tab.title)
                          if (newTitle) handleTabRename(item.id, tab.id, newTitle)
                        }}
                      >
                        {tab.title}
                      </span>
                      {item.tabs.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTabRemove(item.id, tab.id)
                          }}
                          className="text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400"
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>
                  ))}

                  <button
                    onClick={() => handleAddTab(item.id)}
                    className="px-2 py-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Main Content Section */}
              <div className="flex-grow p-2 overflow-auto">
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
                        <DropdownMenuItem onClick={() => handleAddContent(item.id, item.activeTabId, "youtube")}>
                          <Youtube className="w-4 h-4 mr-2" />
                          <span>YouTube Video</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddContent(item.id, item.activeTabId, "text")}>
                          <span className="w-4 h-4 mr-2">T</span>
                          <span>Text Editor</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddContent(item.id, item.activeTabId, "chart")}>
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
        })}
      </div>

      {/* Minimized Items Bar */}
      {minimizedItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-10 flex p-1 bg-gray-100 border-t dark:bg-gray-800 dark:border-gray-700">
          {minimizedItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center px-3 py-1 mx-1 bg-white border cursor-pointer rounded-t-md hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600"
              onClick={() => handleRestore(item.id)}
            >
              <span className="text-xs truncate max-w-[150px]">{item.title}</span>
              <button
                className="ml-2 text-gray-400 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-400"
                onClick={(e) => {
                  e.stopPropagation()
                  removeItem(item.id)
                }}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
