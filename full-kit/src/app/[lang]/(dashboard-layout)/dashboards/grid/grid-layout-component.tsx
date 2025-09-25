"use client"

import {
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { DndContext } from "@dnd-kit/core"
import { Responsive, WidthProvider } from "react-grid-layout"
import { ChevronDown, Plus, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DynamicIcon } from "@/components/ui/icons/dynamic/dynamic-icon"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import GlassGridItem from "./GlassGridItem"
import BookmarkItem from "./bookmark-item"
import { ColumnAdjuster } from "./column-adjuster"
import FileItem from "./file-item"
import FolderItem from "./folder-item"
import GridItem from "./grid-item"
import LayoutDrawer from "./layout-drawer"
import ResponsiveGrid from "./responsive-grid"
import SearchComponent from "./search-component"
import { ThemeToggle } from "./theme-toggle"

import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import "./grid-layout.css"

// Default number of columns
const DEFAULT_COLUMNS = 64

interface MinimizedItem {
  id: string
  title: string
  layout: any
}

export default function GridLayoutComponent() {
  const [columns, setColumns] = useState(DEFAULT_COLUMNS)
  const [layout, setLayout] = useState<any[]>([])
  const [showGrid, setShowGrid] = useState(true)
  const [nextId, setNextId] = useState(1)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [cellSize, setCellSize] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [minimizedItems, setMinimizedItems] = useState<MinimizedItem[]>([])
  const [maximizedItem, setMaximizedItem] = useState<string | null>(null)
  const [previousLayout, setPreviousLayout] = useState<any[]>([])
  const [isMounted, setIsMounted] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const containerRef = useRef(null)

  // Create ResponsiveGridLayout component using useMemo
  const ResponsiveGridLayout = useMemo(() => WidthProvider(Responsive), [])

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const updateCellSize = () => {
      // Calculate the available width for the grid
      const containerWidth = containerRef.current
        ? containerRef.current.offsetWidth
        : window.innerWidth
      const newCellSize = containerWidth / columns
      setCellSize(newCellSize)
    }

    updateCellSize()
    window.addEventListener("resize", updateCellSize)
    return () => window.removeEventListener("resize", updateCellSize)
  }, [isMounted, columns])

  // Add keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Handle column changes
  const handleColumnsChange = useCallback(
    (newColumns: number) => {
      // Scale the layout to maintain proportions
      const scaleFactor = newColumns / columns

      const scaledLayout = layout.map((item) => ({
        ...item,
        x: Math.min(Math.floor(item.x * scaleFactor), newColumns - item.w),
        w: Math.min(item.w, newColumns),
      }))

      setColumns(newColumns)
      setLayout(scaledLayout)
    },
    [columns, layout]
  )

  const handleLayoutChange = useCallback(
    (newLayout: SetStateAction<any[]>) => {
      if (!maximizedItem) {
        setLayout(newLayout)
      }
    },
    [maximizedItem]
  )

  const handleDragStart = useCallback(() => {
    setIsDragging(true)
  }, [])

  const handleDragStop = useCallback(
    (layout: any[], oldItem: any, newItem: { i: any }) => {
      // Ensure the item snaps perfectly to grid
      const snappedLayout = layout.map((item) => {
        if (item.i === newItem.i) {
          return {
            ...item,
            x: Math.round(item.x),
            y: Math.round(item.y),
            w: Math.max(1, Math.round(item.w)),
            h: Math.max(1, Math.round(item.h)),
          }
        }
        return item
      })

      setLayout(snappedLayout)
      setIsDragging(false)
    },
    []
  )

  const handleResizeStop = useCallback((layout, oldItem, newItem) => {
    // Ensure the item snaps perfectly to grid after resize
    const snappedLayout = layout.map((item) => {
      if (item.i === newItem.i) {
        return {
          ...item,
          w: Math.max(1, Math.round(item.w)),
          h: Math.max(1, Math.round(item.h)),
        }
      }
      return item
    })

    setLayout(snappedLayout)
  }, [])

  const addItem = useCallback(
    (type: "window" | "bookmark" | "file" | "folder" = "window") => {
      const newItem = {
        i: `n${nextId}`,
        x: (layout.length * 2) % columns,
        y: Number.POSITIVE_INFINITY,
        w: Math.min(
          type === "bookmark"
            ? 6
            : type === "file"
              ? 8
              : type === "folder"
                ? 10
                : 8,
          columns
        ),
        h:
          type === "bookmark"
            ? 6
            : type === "file"
              ? 8
              : type === "folder"
                ? 12
                : 4,
        title: `${type === "window" ? "Component" : type === "bookmark" ? "Bookmark" : type === "file" ? "File" : "Folder"} ${nextId}`,
        type,
        data:
          type === "bookmark"
            ? { url: "", description: "" }
            : type === "file"
              ? {
                  fileType: "text",
                  content: null,
                  size: 0,
                  lastModified: new Date().toISOString(),
                }
              : type === "folder"
                ? { items: [], expanded: {}, selectedItem: null }
                : null,
      }
      setLayout([...layout, newItem])
      setNextId(nextId + 1)
    },
    [layout, nextId, columns]
  )

  const removeItem = useCallback(
    (itemId: string) => {
      setLayout(layout.filter((item) => item.i !== itemId))
      // Also remove from minimized items if it exists there
      setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
    },
    [layout, minimizedItems]
  )

  const updateItemTitle = useCallback(
    (itemId: string, newTitle: string) => {
      setLayout(
        layout.map((item) =>
          item.i === itemId ? { ...item, title: newTitle } : item
        )
      )

      // Also update in minimized items if it exists there
      setMinimizedItems(
        minimizedItems.map((item) =>
          item.id === itemId ? { ...item, title: newTitle } : item
        )
      )
    },
    [layout, minimizedItems]
  )

  const updateItemData = useCallback(
    (itemId: string, newData: any) => {
      setLayout(
        layout.map((item) =>
          item.i === itemId ? { ...item, data: newData } : item
        )
      )
    },
    [layout]
  )

  const loadLayout = useCallback((newLayout: any[]) => {
    setLayout(newLayout)
    setIsDrawerOpen(false)
  }, [])

  const handleMaximize = useCallback(
    (itemId: string) => {
      if (maximizedItem !== itemId) {
        setPreviousLayout(layout)

        // Find the item to maximize
        const itemToMaximize = layout.find((item) => item.i === itemId)
        if (itemToMaximize) {
          // Create a new layout with just this item at full size
          const maximizedLayout = [
            {
              ...itemToMaximize,
              x: 0,
              y: 0,
              w: columns,
              h: 20, // Adjust height as needed
              static: true,
            },
          ]
          setLayout(maximizedLayout)
          setMaximizedItem(itemId)
        }
      } else {
        // Restore previous layout
        setLayout(previousLayout)
        setMaximizedItem(null)
      }
    },
    [layout, maximizedItem, previousLayout, columns]
  )

  const handleMinimize = useCallback(
    (itemId: string) => {
      // Find the item to minimize
      const itemToMinimize = layout.find((item) => item.i === itemId)
      if (itemToMinimize) {
        // Add to minimized items
        setMinimizedItems([
          ...minimizedItems,
          {
            id: itemId,
            title: itemToMinimize.title,
            layout: itemToMinimize,
          },
        ])

        // Remove from current layout
        setLayout(layout.filter((item) => item.i !== itemId))
      }
    },
    [layout, minimizedItems]
  )

  const handleRestore = useCallback(
    (itemId: string) => {
      // Find the minimized item
      const itemToRestore = minimizedItems.find((item) => item.id === itemId)
      if (itemToRestore) {
        // Add back to layout
        setLayout([...layout, itemToRestore.layout])

        // Remove from minimized items
        setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
      }
    },
    [layout, minimizedItems]
  )

  const handleSearchSelect = useCallback(
    (itemId: string) => {
      // Find item in layout or minimized items and focus/restore it
      const layoutItem = layout.find((item) => item.i === itemId)
      if (layoutItem) {
        // Item is already visible, could add focus/highlight logic here
        return
      }

      const minimizedItem = minimizedItems.find((item) => item.id === itemId)
      if (minimizedItem) {
        handleRestore(itemId)
      }
    },
    [layout, minimizedItems, handleRestore]
  )

  const renderGridItem = (item: any) => {
    const commonProps = {
      id: item.i,
      title: item.title,
      onRemove: () => removeItem(item.i),
      onTitleChange: (newTitle) => updateItemTitle(item.i, newTitle),
      onMaximize: () => handleMaximize(item.i),
      onMinimize: () => handleMinimize(item.i),
    }

    switch (item.type) {
      case "bookmark":
        return (
          <BookmarkItem
            {...commonProps}
            data={item.data || { url: "", description: "" }}
            onDataChange={(newData) => updateItemData(item.i, newData)}
          />
        )
      case "file":
        return (
          <FileItem
            {...commonProps}
            data={
              item.data || {
                fileType: "text",
                content: null,
                size: 0,
                lastModified: new Date().toISOString(),
              }
            }
            onDataChange={(newData) => updateItemData(item.i, newData)}
          />
        )
      case "folder":
        return (
          <FolderItem
            {...commonProps}
            data={item.data || { items: [], expanded: {}, selectedItem: null }}
            onDataChange={(newData) => updateItemData(item.i, newData)}
            allItems={layout}
            onMoveItem={(sourceId, targetFolderId) => {
              // Handle moving items between folders
              console.log("Move item", sourceId, "to folder", targetFolderId)
            }}
          />
        )
      case "glassIcon":
        return (
          <GlassGridItem
          type="glassIcon"
          {...commonProps}
          data={item.data || { items: [], expanded: {}, selectedItem: null }}
          onDataChange={(newData) => updateItemData(item.i, newData)}
          allItems={layout}
          onMoveItem={(sourceId, targetFolderId) => {
            // Handle moving items between folders
            console.log("Move item", sourceId, "to folder", targetFolderId)
          }}
        />
        )
      default:
        return <GridItem {...commonProps} />
    }
  }

  // Don't render anything until client-side libraries are loaded
  if (!isMounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading grid layout...
      </div>
    )
  }

  return (
    <DndContext>
      <div className="h-full p-4">
        <div className="flex justify-between mb-4 ml-16">
          <div className="flex space-x-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  <Plus size={16} className="mr-2" />
                  Add Component
                  <ChevronDown size={16} className="ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => addItem("window")}>
                  <span className="mr-2">🪟</span>
                  Tabbed Window
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => addItem("bookmark")}>
                  <span className="mr-2">🔖</span>
                  Bookmark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => addItem("file")}>
                  <span className="mr-2">📄</span>
                  File
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => addItem("folder")}>
                  <span className="mr-2">📁</span>
                  Folder
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => addItem("glassIcon")}>
                  <span className="mr-2">
                    <DynamicIcon iconName="fc/FcGrid" />
                  </span>
                  Glass Icon
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" onClick={() => setIsSearchOpen(true)}>
              <Search size={16} className="mr-2" />
              Search
              <span className="ml-2 text-xs text-gray-500">⌘K</span>
            </Button>

            <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <DrawerTrigger asChild>
                <Button variant="outline">Save/Load Layout</Button>
              </DrawerTrigger>
              <DrawerContent>
                <LayoutDrawer
                  currentLayout={layout}
                  onLoadLayout={loadLayout}
                />
              </DrawerContent>
            </Drawer>
          </div>
          <div className="flex items-center space-x-3">
            <ColumnAdjuster
              columns={columns}
              onColumnsChange={handleColumnsChange}
            />
            <ThemeToggle />
            <div className="flex items-center space-x-2">
              <Switch
                id="show-grid"
                checked={showGrid}
                onCheckedChange={setShowGrid}
              />
              <Label htmlFor="show-grid">Show Grid</Label>
            </div>
          </div>
        </div>
        <div
          ref={containerRef}
          className={`layout-container relative ${isDragging ? "dragging" : ""}`}
          style={{ height: "calc(100vh - 100px)" }}
        >
          {showGrid && (
            <ResponsiveGrid columns={columns} containerRef={containerRef} />
          )}
          <ResponsiveGridLayout
            className="layout"
            layouts={{ lg: layout }}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{
              lg: columns,
              md: columns,
              sm: columns,
              xs: columns,
              xxs: columns,
            }}
            rowHeight={cellSize}
            onLayoutChange={handleLayoutChange}
            onDragStart={handleDragStart}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
            isDraggable={!maximizedItem}
            isResizable={!maximizedItem}
            compactType={null}
            preventCollision={false}
            margin={[0, 0]}
            containerPadding={[0, 0]}
            useCSSTransforms={true}
          >
            {layout.map((item) => (
              <div key={item.i} className="grid-item">
                {renderGridItem(item)}
              </div>
            ))}
          </ResponsiveGridLayout>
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
                <span className="text-xs truncate max-w-[150px]">
                  {item.title}
                </span>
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

        {/* Search Component */}
        <SearchComponent
          items={layout}
          onSelectResult={handleSearchSelect}
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
        />
      </div>
    </DndContext>
  )
}
