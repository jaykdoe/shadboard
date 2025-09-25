"use client"

import React, { useState, useCallback, useEffect, useRef, useMemo, Suspense } from "react"
import type { PointerEvent } from "react";
import { Responsive, WidthProvider } from "react-grid-layout"
// import { DndContext, DragEndEvent, UniqueIdentifier } from '@dnd-kit/core';
import {
  Calculator,
  Calendar,
  FileText,
  Folder,
  Home,
  ImageIcon,
  Layers,
  Link,
  Menu,
  Moon,
  Music,
  Plus,
  Settings,
  Sun,
  User,
  Video,
  X,
  ArrowLeft,
  ArrowRight,
  CirclePlus
} from "lucide-react"
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  // PointerSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  UniqueIdentifier,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import PointerSensor from "./lib/dndPointerSensor"
import { restrictToWindowEdges, snapCenterToCursor } from "@dnd-kit/modifiers"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { useAlert } from "@/app/hook/AlertContext"
import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import { ToastAlertItemAdded, ToastAlertItemRemoved, ToastAlertSaveSuccess, ToastAlertSaveFail, ToastAlertLoadFail, ToastAlertLoadSuccess, ToastAlertItemRenamed, ToastAlertImportedLayout } from "./grid-alerts"
// import GridItem from "./grid-item"
import GridItem from "@/app/dashboard/GridItem"
import LayoutDrawer from "./layout-drawer"
import ResponsiveGrid from "./responsive-grid"
import { ThemeToggle } from "./theme-toggle"
import { ColumnAdjuster } from "./column-adjuster"

import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"
import "./grid-layout.css"
import "../GRID/app/grid-layout.css"
import ThemeSwitcherButton from "@/components/cuicui/old/theme-switcher/page"
//CUSTOM ICONS
import { AnimatedCircleCheckmark } from "./components/icons/animated-circle-checkmark"
import { AnimatedCircleError } from "./components/icons/animated-circle-error"
import { AnimatedCircleX } from "./components/icons/animated-circle-x"
import { Check } from "./components/icons/animated-check"
import SwitchTheme from "@/app/dashboard/components/icons/animated-theme-toggle"
import GridSwitch from "@/app/dashboard/components/icons/animated-grid-icon-toggle"
import { GridIcon } from "@/app/dashboard/components/icons/animated-grid"
import { AnimatedGridToggle } from "@/app/dashboard/components/icons/animated-grid-toggle"
import SmoothSwitch from "@/components/auiverse/switches/smooth-switch"
import WindowManager from "@/components/ui/resizable-window/manager/window-manager";
//SIDEBAR
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { SidebarDemo }from "@/app/dashboard/components/sidebar/demo"
import { Toast } from "@radix-ui/react-toast"
import { WidgetComponent, Widget } from "../dashboard3/page";
import MiniIconSelector from "@/components/ui/dynamic-icons/icon-selector/mini-selector/mini-icon-selector"
// import MiniIconSelector from "@/components/ui/dynamic-icons/icon-selector/mini-selector/mini-icon-selector-alt"
// import { MiniIconSelector } from "@/components/ui/dynamic-icons/icon-selector/mini-selector/mini-icon-selector-new"
import NormalButton from "@/components/ui/glowing-buttons/normal-button"
import NormalButtonTransparent from "@/components/ui/glowing-buttons/normal-button-transparent"
import GradientButton from "@/components/ui/glowing-buttons/loader"
import DotGrid from '@/components/aa-reactbits/backgrounds/dot-grid/dot-grid';




// Default number of columns
const DEFAULT_COLUMNS = 100

interface MinimizedItem {
  id: string
  title: string
  layout: any
}


// // Types
type WidgetType = "folder" | "shortcut" | "youtube" | "music" | "text" | "calculator" | "weather" | "image"

interface Widget {
  id: string | number
  type: WidgetType
  title: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  isMinimized: boolean
  isMaximized: boolean
  isResizing: boolean
  content?: any
  tabs?: Tab[]
  activeTab?: string
}

interface Tab {
  id: string
  title: string
  content: any
  type: WidgetType
}

// interface ShortcutItem {
//   id: string
//   title: string
//   icon: React.FC | React.ReactElement
//   type: "app" | "web" | "file"
//   url?: string
// }

// // Initial data
// const initialShortcuts: ShortcutItem[] = [
//   { id: "home", title: "Home", icon: () => <Home className="w-5 h-5" />, type: "app" },
//   { id: "calendar", title: "Calendar", icon: () => <Calendar className="w-5 h-5" />, type: "app" },
//   { id: "files", title: "Files", icon: () => <FileText className="w-5 h-5" />, type: "app" },
//   { id: "settings", title: "Settings", icon: () => <Settings className="w-5 h-5" />, type: "app" },
// ]

export default function GridLayoutComponent() {
  const [columns, setColumns] = useState(DEFAULT_COLUMNS)
  const [layout, setLayout] = useState([])
  const [showGrid, setShowGrid] = useState(true)
  const [nextId, setNextId] = useState(1)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [cellSize, setCellSize] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [minimizedItems, setMinimizedItems] = useState<MinimizedItem[]>([])
  const [maximizedItem, setMaximizedItem] = useState<string | null>(null)
  const [previousLayout, setPreviousLayout] = useState<any[]>([])
  const [isMounted, setIsMounted] = useState(false)
  const containerRef = useRef(null)
  const [draggedWidget, setDraggedWidget] = useState<Widget | null>(null)
  const [widgets, setWidgets] = useState<Widget[]>([])
  const [activeId, setActiveId] = useState<null | UniqueIdentifier>(null)  
  const [isAddingTab, setIsAddingTab] = useState(false)
  // Create ResponsiveGridLayout component using useMemo
  const ResponsiveGridLayout = useMemo(() => WidthProvider(Responsive), [])
  const [selectedIcon, setSelectedIcon] = useState("bs/BsPlusSquareDotted");
  const [isIconSelectorOpen, setIsIconSelectorOpen] = useState(false);
  // Sensors for drag and drop
  // const sensors = useSensors(
  //   useSensor(PointerSensor, {
  //     activationConstraint: {
  //       distance: 8,
  //     },
  //   }),
  // )
  //  const pointerSensor = useSensor(PointerSensor, {
  //   activationConstraint: {
  //     distance: 0.01,
  //     tolerance: 5,
  //     delay: 100
  //   }
  // })
  // const mouseSensor = useSensor(MouseSensor)
  // const touchSensor = useSensor(TouchSensor)
  // const keyboardSensor = useSensor(KeyboardSensor)

  //   const sensors = useSensors(
  //   mouseSensor,
  //   touchSensor,
  //   keyboardSensor,
  //   pointerSensor
  // )
  const interactiveTags = [
  "textarea",
  "input",
  "button",
  "select",
  "option",
  "optgroup",
  "video",
  "audio",
];
  const isInteractive = (el: HTMLElement) => {
  if (el.isContentEditable) return true;
  return interactiveTags.includes(el.tagName.toLowerCase());
};
  const isNotInteractive = (el: HTMLElement) => !isInteractive(el);
  const sensors = 
  useSensors(
    useSensor(MouseSensor, {
    activationConstraint: {
      delay: 500, // Delay before activation
      tolerance: 10, // Movement tolerance
      distance: 5, // Required movement distance
  },
    }), 
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
        tolerance: 5,
        delay: 500
      },
      isDraggableElement: isNotInteractive,
    }),
      useSensor(TouchSensor), 
      useSensor(KeyboardSensor)
  )

  
  // Set isMounted to true on component mount
  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const updateCellSize = () => {
      // Calculate the available width for the grid
      const containerWidth = containerRef.current ? containerRef.current.offsetWidth : window.innerWidth
      const newCellSize = containerWidth / columns
      setCellSize(newCellSize)
    }

    updateCellSize()
    window.addEventListener("resize", updateCellSize)
    return () => window.removeEventListener("resize", updateCellSize)
  }, [isMounted, columns])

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
    [columns, layout],
  )

  const handleLayoutChange = useCallback(
    (newLayout) => {
      if (!maximizedItem) {
        setLayout(newLayout)
      }
    },
    [maximizedItem],
  )


    // const handleDragStart = (event: DragStartEvent) => {
    //   setIsDragging(true)
    //   const widgetId = event.active.id as string
    //   const widget = widgets.find((w) => w.id === widgetId)
    //   if (widget) {
    //     setDraggedWidget(widget)
    //   }
    // }
  
    // Handle drag end
    // const handleDragEnd = (event: DragEndEvent) => {
    //   setIsDragging(false)
    //   setDraggedWidget(null)
  
    //   const widgetId = event.active.id as string
    //   const widget = widgets.find((w) => w.id === widgetId)
  
    //   if (widget) {
    //     // Calculate the new position based on the grid
    //     const gridCellWidth = window.innerWidth / columns
    //     const x = Math.round(event.delta.x / gridCellWidth) * gridCellWidth + widget.position.x
    //     const y = Math.round(event.delta.y / 20) * 20 + widget.position.y
  
    //     // Update the widget position
    //     setWidgets(widgets.map((w) => (w.id === widgetId ? { ...w, position: { x, y } } : w)))
    //   }
    // }

    
  // const handleDragStart = useCallback((event) => {
  //   const { id } = event.active;
  //   setActiveId(id);
  //   setIsDragging(true)
  //   return activeId
  // }, [])

    const handleDragStart = useCallback((itemId) => {
    const currentActiveId = layout.find((item) => item.i === itemId)
    setActiveId(currentActiveId)
    setIsDragging(true)
    return activeId
  }, [activeId, layout])
  
  const handleDragEnd= useCallback((itemId) => {
  const currentActiveId = layout.find((item) => item.i === itemId)
  setActiveId(currentActiveId)
    setIsDragging(false)
    return activeId
  }, [activeId, layout])
  
  const handleDragStop = useCallback((layout, oldItem, newItem) => {
    // Ensure the item snaps perfectly to grid
    const snappedLayout = layout.map((item: { i: any; x: number; y: number; w: number; h: number; }) => {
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
    const snappedLayout = layout.map((item: { i: any; w: number; h: number; }) => {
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
      x: (layout.length * 2) % columns,
      y: Number.POSITIVE_INFINITY,
      w: Math.min(12, columns),
      h: 10,
      title: `Component ${nextId}`,
    }
    setLayout([...layout, newItem])
    setNextId(nextId + 1)
    ToastAlertItemAdded(nextId);
  }, [layout, nextId, columns])

  const removeItem = useCallback(
    (itemId) => {
      setLayout(layout.filter((item) => item.i !== itemId))
      // Also remove from minimized items if it exists there
      setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
      ToastAlertItemRemoved(itemId);
    },
    [layout, minimizedItems],
  )

  const updateItemTitle = useCallback(
    (itemId, newTitle) => {
      setLayout(layout.map((item) => (item.i === itemId ? { ...item, title: newTitle } : item)))

      // Also update in minimized items if it exists there
      setMinimizedItems(minimizedItems.map((item) => (item.id === itemId ? { ...item, title: newTitle } : item)))
      ToastAlertItemRenamed(itemId, newTitle);
    },
    [layout, minimizedItems],
  )

  const loadLayout = useCallback((newLayout) => {
    setLayout(newLayout)
    setIsDrawerOpen(false)
    ToastAlertImportedLayout(newLayout.length);
  }, [])

  const handleMaximize = useCallback(
    (itemId) => {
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
    [layout, maximizedItem, previousLayout, columns],
  )

  const handleMinimize = useCallback(
    (itemId) => {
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
    [layout, minimizedItems],

  )

  const handleRestore = useCallback(
    (itemId) => {
      // Find the minimized item
      const itemToRestore = minimizedItems.find((item) => item.id === itemId)
      if (itemToRestore) {
        // Add back to layout
        setLayout([...layout, itemToRestore.layout])

        // Remove from minimized items
        setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
      }
    },
    [layout, minimizedItems],
  )

  // Don't render anything until client-side libraries are loaded
  if (!isMounted) {
    return <div className="flex items-center justify-center h-screen">Loading grid layout...</div>
  }

  const closeWindow = () => {
    window.close();
  }
  // const isActiveSensor = (sensor: SensorDescriptor<SensorOptions>) => sensor.event?.active != null
  // const isDragging = sensors.find(isActiveSensor) != null
  // const isResizing = sensors.find(isActiveSensor) != null
  // const isMoving = sensors.find(isActiveSensor) != null
  // const isSorting = sensors.find(isActiveSensor) != null
  // const isDropping = sensors.find(isActiveSensor) != null
  // const isDraggingOver = sensors.find(isActiveSensor) != null
  // const isResizingOver = sensors.find(isActiveSensor) != null
  // const isMovingOver = sensors.find(isActiveSensor) != null
  // const isSortingOver = sensors.find(isActiveSensor) != null
  // const isDroppingOver = sensors.find(isActiveSensor) != null
  // const isDraggingStart = sensors.find(isActiveSensor) != null
  // const isDraggingEnd = sensors.find(isActiveSensor) != null
  // const isDraggingCancel = sensors.find(isActiveSensor) != null
  // const isDraggingMove = sensors.find(isActiveSensor) != null
  // const isDraggingOverContainer = sensors.find(isActiveSensor) != null
  // const isResizingStart = sensors.find(isActiveSensor) != null
  // const isResizingEnd = sensors.find(isActiveSensor) != null
  // const isResizingCancel = sensors.find(isActiveSensor) != null
  // const isResizingMove = sensors.find(isActiveSensor) != null
  // const isResizingOverContainer = sensors.find(isActiveSensor) != null
  // const isMovingStart = sensors.find(isActiveSensor) != null
  // const isMovingEnd = sensors.find(isActiveSensor) != null
  // const isMovingCancel = sensors.find(isActiveSensor) != null
  // const isMovingMove = sensors.find(isActiveSensor) != null
  // const isMovingOverContainer = sensors.find(isActiveSensor) != null
  // const activeTitle = sensors.find(isActiveSensor)?.event?.active?.title
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      // onDragStart={({ active }) => setActiveId(active.id)}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      // onDragCancel={handleDragCancel}
      // onDragOver={handleDragOver}
      // onDragMove={handleDragMove}
      modifiers={[restrictToWindowEdges, snapCenterToCursor]}
    >
      <div className="h-full p-4">
        <header className="flex h-10 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
        <div className="flex justify-between mb-4">
          <SidebarTrigger className="-ml-1" />
          <div className="absolute flex items-center space-x-3 left-12">
            
            <NormalButton onClick={addItem}>Add Component</NormalButton>
            <GradientButton></GradientButton>
            {/* <WindowManager
            key={nextId.toString()}
            id={nextId.toString()}
            initialTitle={"title"}
            style={}
            children={<div className="w-full h-full">Window content</div>}
            x={0}
            y={0}
            onClose={closeWindow} // Pass the onClose function as a prop to the WindowManager children
            /> */}
            {/* <WindowManager /> */}
            <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <DrawerTrigger asChild>
                <NormalButtonTransparent>Save/Load Layout</NormalButtonTransparent>
                {/* <Button size="xs" variant="outline">Save/Load Layout</Button> */}
              </DrawerTrigger>
              <DrawerContent>
                <LayoutDrawer currentLayout={layout} onLoadLayout={loadLayout} />
              </DrawerContent>
            </Drawer>
          </div>
          <div className="absolute flex items-center space-x-3 right-12">
            <ColumnAdjuster columns={columns} onColumnsChange={handleColumnsChange} />
            <ThemeToggle />
            <div className="flex items-center space-x-2">
              <SmoothSwitch id="showGrid" checked={showGrid} onChange={setShowGrid} />
              <Label htmlFor="smooth">{showGrid === true ? "Hide" : "Show"} Grid</Label>
              {/* <Switch id="show-grid" checked={showGrid} onCheckedChange={setShowGrid} />
              <Label htmlFor="show-grid">Show Grid</Label> */}
            </div>
            <div className="flex items-center space-x-2">
            <ThemeSwitcherButton/>
            </div>
            <div className="flex items-center space-x-2">
            <SwitchTheme
              width={32}
              height={32}
            />
            </div>
          </div>
        </div>
        </header>
        <div
          ref={containerRef}
          className={`layout-container relative z-2 ${isDragging ? "dragging" : ""}`}
          style={{ height: "calc(100vh - 100px)" }}
        >
          {/* <div style={{ width: '100%', height: '600px', position: 'absolute', left: '2px', top: '2px'}}>
  <DotGrid
    dotSize={10}
    gap={(innerWidth - 32) / (columns - 1)}
    baseColor="#5227FF"
    activeColor="#5227FF"
    proximity={120}
    shockRadius={250}
    shockStrength={5}
    resistance={750}
    returnDuration={1.5}
  />
</div> */}
          {showGrid && <ResponsiveGrid columns={columns} containerRef={containerRef} />}
          <ResponsiveGridLayout
            className="layout z-1"
            layouts={{ lg: layout }}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: columns, md: columns, sm: columns, xs: columns, xxs: columns }}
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
                <GridItem
                  id={item.i}
                  title={item.title}
                  onRemove={() => removeItem(item.i)}
                  onTitleChange={(newTitle) => updateItemTitle(item.i, newTitle)}
                  onMaximize={() => handleMaximize(item.i)}
                  onMinimize={() => handleMinimize(item.i)}
                />
              </div>
            ))}
              {/* Drag Overlay */}
                          {/* <DragOverlay>
                            {activeId ? (
                              (() => {
                                const activeItem = layout.find((item) => item.i === activeId);
                                const activeTitle = activeItem ? activeItem.title : "";
                                return (
                                  <div className="opacity-50 pointer-events-none">
                                    <GridItem
                                      id={String(activeId)} // Convert activeId to string before passing it to GridItem component. {activeId}
                                      title={activeTitle}
                                      onRemove={() => removeItem(activeId)}
                                      onTitleChange={(newTitle) => updateItemTitle(activeId, newTitle)}
                                      onMaximize={() => handleMaximize(activeId)}
                                      onMinimize={() => handleMinimize(activeId)}
                                    />
                                  </div>
                                );
                              })()
                            ) : null} */}
                            {/* {isResizing && (
                              <div className="opacity-50 pointer-events-none">
                                <GridItem
                                  id={activeId}
                                  title={activeTitle}
                                  onRemove={() => removeItem(activeId)}
                                  onTitleChange={(newTitle) => updateItemTitle(activeId, newTitle)}
                                  onMaximize={() => handleMaximize(activeId)}
                                  onMinimize={() => handleMinimize(activeId)}
                                />
                              </div>
                            )} */}
                            {/* {isDragging ? (
                               (() => {
                                const activeItem = layout.find((item) => item.i === activeId);
                                const activeTitle = activeItem ? activeItem.title : "";
                                return (                             
                              <div className="scale-150 opacity-50 pointer-events-none">
                                <GridItem
                                  id={String(activeId)}
                                  title={activeTitle}
                                  onRemove={() => removeItem(activeId)}
                                  onTitleChange={(newTitle) => updateItemTitle(activeId, newTitle)}
                                  onMaximize={() => handleMaximize(activeId)}
                                  onMinimize={() => handleMinimize(activeId)}
                                />
                              </div>
                                 );
                              })()                             
                           ) : null} */}
                            {/* {isMinimizing && (
                              <div className="opacity-50 pointer-events-none">
                                <GridItem
                                  id={activeId}
                                  title={activeTitle}
                                  onRemove={() => removeItem(activeId)}
                                  onTitleChange={(newTitle) => updateItemTitle(activeId, newTitle)}
                                  onMaximize={() => handleMaximize(activeId)}
                                  onMinimize={() => handleMinimize(activeId)}
                                />
                              </div>
                          )} */}
                          
                          {/* </DragOverlay> */}
          </ResponsiveGridLayout>
        </div>

        {/* Minimized Items Bar */}
        {minimizedItems.length > 0 && (
          <div className="fixed bottom-0 left-[100px] flex p-1 bg-transparent z-50 dark:bg-transparent dark:border-gray-700">
            {minimizedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center px-3 pt-1 mx-1 -mb-1 w-[100px] h-[35px] bg-white  cursor-pointer rounded-t-md hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-800 dark:hover:bg-gray-800  dark:hover:border-zinc-900 border-2 border-gray-200"
                onClick={() => handleRestore(item.id)}
              >
                <span
                 onClick={(e) => {
                      e.stopPropagation()
                    }}
                >

                  <Tooltip>
                    <TooltipTrigger>
                  <MiniIconSelector
                    selectedIcon={selectedIcon}
                    onSelectIcon={setSelectedIcon}
                    className={`absolute text-zinc-400 hover:text-rose-500 z-50 inline-flex w-[full] ` + isIconSelectorOpen ? "translate-y-[700px]" : "bottom-[700px]"}
                    onClick={() => setIsIconSelectorOpen(!isIconSelectorOpen)}
                    />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Set a custom icon for Window: {item.title}</p>
                    </TooltipContent>
                    </Tooltip>

                </span>
                <span className="text-xs truncate max-w-[150px]">{item.title}</span>
                {/* <button
                  className="ml-2 text-gray-400 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-500"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeItem(item.id)
                  }}
                > */}
                <div className="absolute rotate-45 right-3 top-2 text-zinc-400 hover:text-rose-500">
                  <CirclePlus size={14} onClick={(e) => {
                    e.stopPropagation()
                    removeItem(item.id)
                  }} />
                  </div>
                {/* </button> */}
              </div>
            ))}
          </div>
        )}
      </div>
    </DndContext>
  )
}


// "use client"

// import { useState, useCallback, useEffect, useRef } from "react"
// import { Responsive, WidthProvider } from "react-grid-layout"
// import { DndContext } from "@dnd-kit/core"
// import { Button } from "@/components/ui/button"
// import { Switch } from "@/components/ui/switch"
// import { Label } from "@/components/ui/label"
// import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
// import GridItem from "./grid-item"
// import LayoutDrawer from "./layout-drawer"
// import ResponsiveGrid from "./responsive-grid"
// import { ThemeToggle } from "./theme-toggle"
// import { ColumnAdjuster } from "./column-adjuster"
// import "react-grid-layout/css/styles.css"
// import "react-resizable/css/styles.css"
// import "./grid-layout.css"
// import { X } from "lucide-react"

// const ResponsiveGridLayout = WidthProvider(Responsive)

// const COLUMNS = 64

// interface MinimizedItem {
//   id: string
//   title: string
//   layout: any
// }

// export default function GridLayoutComponent() {
//   const [layout, setLayout] = useState([])
//   const [showGrid, setShowGrid] = useState(true)
//   const [nextId, setNextId] = useState(1)
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false)
//   const [cellSize, setCellSize] = useState(0)
//   const [isDragging, setIsDragging] = useState(false)
//   const [minimizedItems, setMinimizedItems] = useState<MinimizedItem[]>([])
//   const [maximizedItem, setMaximizedItem] = useState<string | null>(null)
//   const [previousLayout, setPreviousLayout] = useState<any[]>([])
//   const containerRef = useRef(null)

//   useEffect(() => {
//     const updateCellSize = () => {
//       // Calculate the available width for the grid
//       const containerWidth = containerRef.current ? containerRef.current.offsetWidth : window.innerWidth
//       const newCellSize = containerWidth / COLUMNS
//       setCellSize(newCellSize)
//     }

//     updateCellSize()
//     window.addEventListener("resize", updateCellSize)
//     return () => window.removeEventListener("resize", updateCellSize)
//   }, [])

//   // const handleLayoutChange = useCallback((newLayout) => {
//   //   setLayout(newLayout)
//   // }, [])

//   const handleLayoutChange = useCallback(
//     (newLayout) => {
//       if (!maximizedItem) {
//         setLayout(newLayout)
//       }
//     },
//     [maximizedItem],
//   )

//   const handleDragStart = useCallback(() => {
//     setIsDragging(true)
//   }, [])

//   const handleDragStop = useCallback((layout, oldItem, newItem) => {
//     // Ensure the item snaps perfectly to grid
//     const snappedLayout = layout.map((item) => {
//       if (item.i === newItem.i) {
//         return {
//           ...item,
//           x: Math.round(item.x),
//           y: Math.round(item.y),
//           w: Math.max(1, Math.round(item.w)),
//           h: Math.max(1, Math.round(item.h)),
//         }
//       }
//       return item
//     })

//     setLayout(snappedLayout)
//     setIsDragging(false)
//   }, [])

//   const handleResizeStop = useCallback((layout, oldItem, newItem) => {
//     // Ensure the item snaps perfectly to grid after resize
//     const snappedLayout = layout.map((item) => {
//       if (item.i === newItem.i) {
//         return {
//           ...item,
//           w: Math.max(1, Math.round(item.w)),
//           h: Math.max(1, Math.round(item.h)),
//         }
//       }
//       return item
//     })

//     setLayout(snappedLayout)
//   }, [])

//   const addItem = useCallback(() => {
//     const newItem = {
//       i: `n${nextId}`,
//       x: (layout.length * 2) % COLUMNS,
//       y: Number.POSITIVE_INFINITY,
//       w: 8,
//       h: 4,
//       title: `Component ${nextId}`,
//     }
//     setLayout([...layout, newItem])
//     setNextId(nextId + 1)
//   }, [layout, nextId])

//   const removeItem = useCallback(
//     (itemId) => {
//       setLayout(layout.filter((item) => item.i !== itemId))
//         // Also remove from minimized items if it exists there
//         setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
//     },
//     [layout, minimizedItems],
//   )

//   const updateItemTitle = useCallback(
//     (itemId, newTitle) => {
//       setLayout(layout.map((item) => (item.i === itemId ? { ...item, title: newTitle } : item)))
//       // Also update in minimized items if it exists there
//       setMinimizedItems(minimizedItems.map((item) => (item.id === itemId ? { ...item, title: newTitle } : item)))
//     },
//     [layout, minimizedItems],
//   )

//   const loadLayout = useCallback((newLayout) => {
//     setLayout(newLayout)
//     setIsDrawerOpen(false)
//   }, [])

//   const handleMaximize = useCallback(
//     (itemId) => {
//       if (maximizedItem !== itemId) {
//         setPreviousLayout(layout)

//         // Find the item to maximize
//         const itemToMaximize = layout.find((item) => item.i === itemId)
//         if (itemToMaximize) {
//           // Create a new layout with just this item at full size
//           const maximizedLayout = [
//             {
//               ...itemToMaximize,
//               x: 0,
//               y: 0,
//               w: COLUMNS,
//               h: 20, // Adjust height as needed
//               static: true,
//             },
//           ]
//           setLayout(maximizedLayout)
//           setMaximizedItem(itemId)
//         }
//       } else {
//         // Restore previous layout
//         setLayout(previousLayout)
//         setMaximizedItem(null)
//       }
//     },
//     [layout, maximizedItem, previousLayout],
//   )

//   const handleMinimize = useCallback(
//     (itemId) => {
//       // Find the item to minimize
//       const itemToMinimize = layout.find((item) => item.i === itemId)
//       if (itemToMinimize) {
//         // Add to minimized items
//         setMinimizedItems([
//           ...minimizedItems,
//           {
//             id: itemId,
//             title: itemToMinimize.title,
//             layout: itemToMinimize,
//           },
//         ])

//         // Remove from current layout
//         setLayout(layout.filter((item) => item.i !== itemId))
//       }
//     },
//     [layout, minimizedItems],
//   )

//   const handleRestore = useCallback(
//     (itemId) => {
//       // Find the minimized item
//       const itemToRestore = minimizedItems.find((item) => item.id === itemId)
//       if (itemToRestore) {
//         // Add back to layout
//         setLayout([...layout, itemToRestore.layout])

//         // Remove from minimized items
//         setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
//       }
//     },
//     [layout, minimizedItems],
//   )

//   return (
//     <DndContext>
//       <div className="h-full p-4">
//         <div className="flex justify-between mb-4">
//           <div className="flex space-x-2">
//             <Button onClick={addItem}>Add Component</Button>
//             <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
//               <DrawerTrigger asChild>
//                 <Button variant="outline">Save/Load Layout</Button>
//               </DrawerTrigger>
//               <DrawerContent>
//                 <LayoutDrawer currentLayout={layout} onLoadLayout={loadLayout} />
//               </DrawerContent>
//             </Drawer>
//           </div>
//           <div className="flex items-center space-x-2">
//             <Switch id="show-grid" checked={showGrid} onCheckedChange={setShowGrid} />
//             <Label htmlFor="show-grid">Show Grid</Label>
//           </div>
//         </div>
//         <div
//           ref={containerRef}
//           className={`layout-container relative ${isDragging ? "dragging" : ""}`}
//           style={{ height: "calc(100vh - 100px)" }}
//         >
//           {showGrid && <ResponsiveGrid columns={COLUMNS} containerRef={containerRef} />}
//           <ResponsiveGridLayout
//             className="layout"
//             layouts={{ lg: layout }}
//             breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
//             cols={{ lg: COLUMNS, md: COLUMNS, sm: COLUMNS, xs: COLUMNS, xxs: COLUMNS }}
//             rowHeight={cellSize}
//             onLayoutChange={handleLayoutChange}
//             onDragStart={handleDragStart}
//             onDragStop={handleDragStop}
//             onResizeStop={handleResizeStop}
//             isDraggable={!maximizedItem}
//             isResizable={!maximizedItem}
//             compactType={null}
//             preventCollision={false}
//             margin={[0, 0]}
//             containerPadding={[0, 0]}
//             useCSSTransforms={true}
//           >
//             {layout.map((item) => (
//               <div key={item.i} className="grid-item">
//                 <GridItem
//                   id={item.i}
//                   title={item.title}
//                   onRemove={() => removeItem(item.i)}
//                   onTitleChange={(newTitle) => updateItemTitle(item.i, newTitle)}
//                   onMaximize={() => handleMaximize(item.i)}
//                   onMinimize={() => handleMinimize(item.i)}
//                 />
//               </div>
//             ))}
//           </ResponsiveGridLayout>
//         </div>
        
//         {/* Minimized Items Bar */}
//         {minimizedItems.length > 0 && (
//           <div className="fixed bottom-0 left-0 right-0 z-10 flex p-1 bg-gray-100 border-t">
//             {minimizedItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="flex items-center px-3 py-1 mx-1 bg-white border cursor-pointer rounded-t-md hover:bg-gray-50"
//                 onClick={() => handleRestore(item.id)}
//               >
//                 <span className="text-xs truncate max-w-[150px]">{item.title}</span>
//                 <button
//                   className="ml-2 text-gray-400 hover:text-red-500"
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     removeItem(item.id)
//                   }}
//                 >
//                   <X size={12} />
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </DndContext>
//   )
// }

