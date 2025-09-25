"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { Responsive, WidthProvider } from "react-grid-layout"
import { DndContext } from "@dnd-kit/core"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import GridItem from "./grid-item"
import LayoutDrawer from "./layout-drawer"
import ResponsiveGrid from "./responsive-grid"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import "./grid-layout.css"

const ResponsiveGridLayout = WidthProvider(Responsive)

const COLUMNS = 64

export default function GridLayout() {
  const [layout, setLayout] = useState([])
  const [showGrid, setShowGrid] = useState(true)
  const [nextId, setNextId] = useState(1)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [cellSize, setCellSize] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const updateCellSize = () => {
      // Calculate the available width for the grid
      const containerWidth = containerRef.current ? containerRef.current.offsetWidth : window.innerWidth
      const newCellSize = containerWidth / COLUMNS
      setCellSize(newCellSize)
    }

    updateCellSize()
    window.addEventListener("resize", updateCellSize)
    return () => window.removeEventListener("resize", updateCellSize)
  }, [])

  const handleLayoutChange = useCallback((newLayout) => {
    setLayout(newLayout)
  }, [])

  const handleDragStart = useCallback(() => {
    setIsDragging(true)
  }, [])

  const handleDragStop = useCallback((layout, oldItem, newItem) => {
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
  }, [])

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

  const addItem = useCallback(() => {
    const newItem = {
      i: `n${nextId}`,
      x: (layout.length * 2) % COLUMNS,
      y: Number.POSITIVE_INFINITY,
      w: 8,
      h: 4,
      title: `Component ${nextId}`,
    }
    setLayout([...layout, newItem])
    setNextId(nextId + 1)
  }, [layout, nextId])

  const removeItem = useCallback(
    (itemId) => {
      setLayout(layout.filter((item) => item.i !== itemId))
    },
    [layout],
  )

  const updateItemTitle = useCallback(
    (itemId, newTitle) => {
      setLayout(layout.map((item) => (item.i === itemId ? { ...item, title: newTitle } : item)))
    },
    [layout],
  )

  const loadLayout = useCallback((newLayout) => {
    setLayout(newLayout)
    setIsDrawerOpen(false)
  }, [])

  return (
    <DndContext>
      <div className="h-full p-4">
        <div className="flex justify-between mb-4">
          <div className="flex space-x-2">
            <Button onClick={addItem}>Add Component</Button>
            <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <DrawerTrigger asChild>
                <Button variant="outline">Save/Load Layout</Button>
              </DrawerTrigger>
              <DrawerContent>
                <LayoutDrawer currentLayout={layout} onLoadLayout={loadLayout} />
              </DrawerContent>
            </Drawer>
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="show-grid" checked={showGrid} onCheckedChange={setShowGrid} />
            <Label htmlFor="show-grid">Show Grid</Label>
          </div>
        </div>
        <div
          ref={containerRef}
          className={`layout-container relative ${isDragging ? "dragging" : ""}`}
          style={{ height: "calc(100vh - 100px)" }}
        >
          {showGrid && <ResponsiveGrid columns={COLUMNS} containerRef={containerRef} />}
          <ResponsiveGridLayout
            className="layout"
            layouts={{ lg: layout }}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: COLUMNS, md: COLUMNS, sm: COLUMNS, xs: COLUMNS, xxs: COLUMNS }}
            rowHeight={cellSize}
            onLayoutChange={handleLayoutChange}
            onDragStart={handleDragStart}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
            isDraggable
            isResizable
            compactType={null}
            preventCollision={false}
            margin={[0, 0]}
            containerPadding={[0, 0]}
            useCSSTransforms={true}
          >
            {layout.map((item) => (
              <div key={item.i} className="grid-item">
                <GridItem
                  id={item.i}
                  title={item.title}
                  onRemove={() => removeItem(item.i)}
                  onTitleChange={(newTitle) => updateItemTitle(item.i, newTitle)}
                />
              </div>
            ))}
          </ResponsiveGridLayout>
        </div>
      </div>
    </DndContext>
  )
}
