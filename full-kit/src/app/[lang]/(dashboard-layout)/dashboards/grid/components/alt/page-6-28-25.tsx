"use client"

// DEPENDANCIES
import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import dynamic from "next/dynamic"
import { useAlert } from "@/app/hook/AlertContext"
import { DndContext, DragEndEvent } from "@dnd-kit/core"
import { Responsive, WidthProvider } from "react-grid-layout"

import "react-grid-layout/css/styles.css"
import "react-resizable/css/styles.css"

// import GridItem from "@/app/dashboard/NewGridItem"
import GridItem from "@/app/dashboard/GridItem"
import { Toaster, toast } from "sonner"

// BASIC COMPONENTS
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
// import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useCanvas } from "../hook/useCanvas"
import {
  ToastAlertItemAdded,
  ToastAlertItemRemoved,
  ToastAlertLoadFail,
  ToastAlertLoadSuccess,
  ToastAlertSaveFail,
  ToastAlertSaveSuccess,
} from "./grid-alerts"
// GRID COMPONENTS
import GridLayoutComponent from "./grid-layout-component"
import useCanvasCursor from "@/app/hook/useCanvasCursor.js"
// import GridItem from "@/app/dashboard/AddGridItem"
// import GridItem from "@/app/dashboard/add-grid-item"
// import GridItem from "@/app/dashboard/grid-item"
// import TabbedWindowManager from "./grid-item-tabbed-window"
// import GridItem from "@/app/dashboard/GridItemFlip"
import "../GRID/app/grid-layout.css"

import { CircleX, X } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { RaycastCMDK } from "@/components/ui/cmdk/menus/raycast"
import GlassmorphismDock from "@/components/ui/docks/glassmorphism-dock/page"
// import Page from '@/app/comments/components/Page.js';
// import DockAnimation from "@/app/dashboard/components/dock-menu/docker-menu"
import DockAnimation from "@/components/ui/docks/macos-dock"
// import { InteractiveGridPattern } from "@/components/canvas/grid/interactive-grid"
import MiniIconSelector from "@/components/ui/dynamic-icons/icon-selector/mini-selector/mini-icon-selector"
// import ResizableWindow from "@/components/ui/windows/resizable-window"
import WindowManager from "@/components/ui/resizable-window/manager/window-manager"
import { Separator } from "@/components/ui/separator"
// SIDEBAR COMPONENTS
import { AppSidebar } from "@/components/ui/sidebar16/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import BatteryAnimatedIcon from "./components/icons/animated-battery"
import { Check } from "./components/icons/animated-check"
//CUSTOM ICONS
import { AnimatedCircleCheckmark } from "./components/icons/animated-circle-checkmark"
import { AnimatedCircleError } from "./components/icons/animated-circle-error"
import { AnimatedCircleX } from "./components/icons/animated-circle-x"
// import ResizableWindow from "@/app/dashboard/components/resizable-window/resizable-window"
// import { TabbedWindowManager } from "./grid-item-tabbed-window"
import Window from "./components/window/Window"
import { FamilyButtonDemo } from "@/app/app/components/buttons/family-button"
import WallpaperMain from "@/app/app/components/wallpaper/main"
import SwitchModeButton from "@/app/comments/components/SwitchModeButton.js"
import { GridIcon } from "@/app/dashboard/components/icons/animated-grid"
import GridSwitch from "@/app/dashboard/components/icons/animated-grid-icon-toggle"
import { AnimatedGridToggle } from "@/app/dashboard/components/icons/animated-grid-toggle"
import SwitchTheme from "@/app/dashboard/components/icons/animated-theme-toggle"
import { GridColumns } from "@/app/dashboard/components/popovers/popover-form"
import ResizableWindow from "@/app/dashboard/components/resizable-window/resizable-window-item"
import { SidebarDemo } from "@/app/dashboard/components/sidebar/demo"
import Page from "@/app/dashboard/components/win11/app/page"
import LockScreen from "@/app/dashboard/components/win11/components//lock-screen"
// import { NewWidgetMenu3 } from "@/components/ui/new-widget-menu/new-widget-menus";
// import FloatingMenu from "@/components/ui/new-widget-menu/animated-floating-menu";
// import { Item } from "@/app/app/components/widgets/dndKit/snapToGrid/components/Item/Item"
// import NewWidget from "../../app/app/components/widgets/gridstack/oldWidget.js"
// "@/app/app/components/widgets/gridstack/newWwidget.jsx"

// CUSTOM COMPONENTS
import TaskBar from "@/app/dashboard/components/windows11/components/TaskBar"
// import TabbedWindowManager from "@/app/dashboard/grid-item-tabbed-window"
import GlassFolder from "@/components/aa-reactbits/glass-icons/GlassFolder"
// import TaskBar from "@/app/dashboard/components/windows11-alt/TaskBar/index"
// import TaskBar from "@/app/dashboard/components/win11/components/TaskBar/index"
import GlassIconsDemo from "@/components/aa-reactbits/glass-icons/demo"
import SmoothSwitch from "@/components/auiverse/switches/smooth-switch"
import ExpandingIconMenu from "@/components/codepen/expanding-icon-menu/menu"
import ThemeToggle from "@/components/codepen/theme-toggle/toggle"
import {
  ContextMenu,
  ContextMenuTrigger,
} from "@/components/cuicui/ui/cuicui/application-ui/context-menu/mac-os-context-menu/mac-os-context-menu"
import PreviewMacOsContextMenu from "@/components/cuicui/ui/cuicui/application-ui/context-menu/mac-os-context-menu/mac-os-context-menu.altvariant"
import DynamicIslandTodo from "@/components/v0/dynamic-todo/DynamicIslandTodo"
import ResponsiveGrid from "../GRID/app/responsive-grid"
// import { ThemeToggle } from "./theme-toggle"
import { ColumnAdjuster } from "./column-adjuster"
// import GridItem from "./grid-item"
import LayoutDrawer from "./layout-drawer"
import SimpleGrid from "./simple-grid"

import "@/app/comments/App.css"

// import WindowManagerComponent from "@/components/ui/resizable-window/manager/window-manager";
// import WindowManager from "@/components/ui/resizable-window/manager/window-manager2";
import OpenResizableWindow from "@/components/ui/resizable-window/app/openWindow"
import CommentSystem from "@/app/app/components/widgets/dndKit/v0/comments/comment-system"
import CommentPage from "@/app/comments/components/Page.js"
import Home from "@/app/dashboard/components/desktop/app/page"
import FileExplorer from "@/app/dashboard/components/file-explorer/components/FileExplorer"
import FolderSystem from "@/app/dashboard/components/folders/app"
// import AnimatedRainbowBox from "@/components/codepen/animated-rainbow-box/rainbow-box";
// const EnhancedPageBuilder = dynamic(() => import("@/app/app/enhanced-page-builder-alt"));
// import SpeedTest from "@/components/ui/widgets/speedometer/1/speed-test/speed";
// import MultiLevelDropdownMenu from '@/app/app/components/menu/centerMenu/framerMenu/multi-level/dropdown-menu';
// import IsometricColorPicker from "@/components/ui/color-pickers/isometric/color-pad";
// import MyCanvas from "@/app/app/components/canvas/hooks/useCanvas";
// import SidePanelExample from "@/components/cult/side-panel/example";
// import ColorfulFluids from "@/app/app/components/canvas/interactive/color-fluids/fluids";
// const Canvas = dynamic(() => import("@/app/app/components/canvas/canvas.jsx"), { suspense: true })
// const ShaderToyBG = dynamic(() => import("@/components/ui/shader-toy/app/page"), { suspense: true })
// const AnimatedFlyoutMenu = dynamic(() => import("@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/flyout/flyout"), { ssr: false });

// const FadedLogo = dynamic(() => import("./components/loading/fade/bottom/fade"), { ssr: false });
// const Clouds = dynamic(() => import("./components/loading/outline/clouds"), { ssr: false });
// const FluidOverFont = dynamic(() => import("@/app/app/components/canvas/cursors/fluid-font/index.jsx"), { ssr: false });
// const App = dynamic(() => import("@/components/ui/dnd-grid/App"), { ssr: false });
// const Home = dynamic(() => import("@/components/dnd-snap-to-grid/pages/index"), { ssr: false });
// const App = dynamic(() => import("./components/widgets/dndkit/cards/app"), { ssr: false });
// const NewResource = dynamic(() => import("./components/widgets/dndkit/dashboard-builder/2/App.js"), { ssr: false });
// const NestedLayoutBuilder = dynamic(() => import("./components/widgets/dndKit/nested/builder/App.js"), { ssr: false });
// const MatrixRain = dynamic(() => import("./components/canvas/animations/matrix-rain/rain"), { ssr: false });
// const FamilyButtonDemo = dynamic(() => import("./components/buttons/family-button"), { ssr: false });
// import AppFocusPage from "../app/page.tsx";
import BackgroundGrid from "@/app/dashboard/components/grid/animated-grid"
import WindowManagerComponent1 from "@/components/window-manager"

const ShaderToyBG = dynamic(
  () => import("@/components/ui/shader-toy/app/page"),
  { suspense: true }
)
const MainList = dynamic(() => import("@/app/app/components/menu/mainList"), {
  ssr: false,
})
const LogoOutline = dynamic(
  () => import("@/app/app/components/canvas/outline/outline"),
  { ssr: false }
)
const ControlComponents = dynamic(
  () => import("@/app/app/controller/controlComponents"),
  { ssr: false }
)
const NewWidget = dynamic(
  () => import("@/app/app/components/widgets/gridstack/widget.jsx"),
  { ssr: false }
)

const ResponsiveGridLayout = WidthProvider(Responsive)

const COLUMNS = 100

interface MinimizedItem {
  id: string
  title: string
  layout: any
}

export default function GridLayoutComponents() {
  const [theme, setTheme] = useState("dark")
  // const [cols, setCols] = useState(COLUMNS)
  const [layout, setLayout] = useState([])
  const [showGrid, setShowGrid] = useState(true)
  const [nextId, setNextId] = useState(1)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [cellSize, setCellSize] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [minimizedItems, setMinimizedItems] = useState<MinimizedItem[]>([])
  const [maximizedItem, setMaximizedItem] = useState<string | null>(null)
  const [previousLayout, setPreviousLayout] = useState<any[]>([])
  // const { setCursor } = useCanvasCursor();
  // const { canvasRef, setCanvasRef } = useCanvas();
  const [isMounted, setIsMounted] = useState(false)
  const containerRef = useRef(null)
  const { openAlert, toastAlert, closeAlert }: any = useAlert()
  const [selectedIcon, setSelectedIcon] = useState("lu/LuAlarmClockCheck")
  const [windows, setWindows] = useState([
    {
      id: "1",
      title: "Window 1",
      content: "Content for Window 1",
      position: { x: 1, y: 1 },
    },
  ])
  const [folder, setFolder] = useState([
    {
      id: "1",
      title: "Folder1",
      content: "Content for Folder 1",
      position: { x: 1, y: 1 },
    },
  ])
  // Create ResponsiveGridLayout component using useMemo
  // const ResponsiveGridLayout = useMemo(() => WidthProvider(Responsive), [])

  // useEffect(() => {
  //   setIsMounted(true)
  // }, [])

  // useEffect(() => {
  //   if (!isMounted) return

  //   const updateCellSize = () => {
  //     // Calculate the available width for the grid
  //     const containerWidth = containerRef.current ? containerRef.current.offsetWidth : window.innerWidth
  //     const newCellSize = containerWidth / cols
  //     setCellSize(newCellSize)
  //   }

  //   updateCellSize()
  //   window.addEventListener("resize", updateCellSize)
  //   return () => window.removeEventListener("resize", updateCellSize)
  // }, [isMounted, cols])

  //   // Handle column changes
  //   const handleColumnsChange = useCallback(
  //     (newCols: number) => {
  //       // Scale the layout to maintain proportions
  //       const scaleFactor = newCols / cols

  //       const scaledLayout = layout.map((item) => ({
  //         ...item,
  //         x: Math.min(Math.floor(item.x * scaleFactor), newCols - item.w),
  //         w: Math.min(item.w, newCols),
  //       }))

  //       setCols(newCols)
  //       setLayout(scaledLayout)
  //     },
  //     [cols, layout],
  //   )

  const handleThemeChange = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"))
  }

  const handleGridToggle = (showGrid: boolean) => {
    setShowGrid(!showGrid)
    console.log("showGrid: ", showGrid)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event

    setWindows((windows) =>
      windows.map((win) => {
        if (win.id === active.id.split("-")[1]) {
          return {
            ...win,
            position: {
              x: win.position.x + delta.x,
              y: win.position.y + delta.y,
            },
          }
        }
        return win
      })
    )
  }

  const handleClose = (id: string) => {
    setWindows((windows) => windows.filter((win) => win.id !== id))
  }
  const addFolder = () => {
    const newFolder = {
      id: `${folder.length + 1}`,
      title: `Window ${windows.length + 1}`,
      content: `Content for Window ${windows.length + 1}`,
      position: { x: 20 * windows.length, y: 20 * windows.length },
    }
    setWindows([...windows, newFolder])
  }

  const addWindow = () => {
    const newWindow = {
      id: `${windows.length + 1}`,
      title: `Window ${windows.length + 1}`,
      content: `Content for Window ${windows.length + 1}`,
      position: { x: 20 * windows.length, y: 20 * windows.length },
    }
    setWindows([...windows, newWindow])
  }

  useEffect(() => {
    const updateCellSize = () => {
      // Calculate the available width for the grid
      const containerWidth = containerRef.current
        ? containerRef.current.offsetWidth
        : window.innerWidth
      const newCellSize = containerWidth / COLUMNS
      setCellSize(newCellSize)
    }

    updateCellSize()
    window.addEventListener("resize", updateCellSize)
    return () => window.removeEventListener("resize", updateCellSize)
  }, [])

  const handleLayoutChange = useCallback(
    (newLayout) => {
      if (!maximizedItem) {
        setLayout(newLayout)
      }
    },
    [maximizedItem]
  )

  // const handleDragStart = useCallback(() => {
  //   setIsDragging(true)
  // }, [])

  // const handleDragStop = useCallback((layout, oldItem, newItem) => {
  //   // Ensure the item snaps perfectly to grid
  //   const snappedLayout = layout.map((item) => {
  //     if (item.i === newItem.i) {
  //       return {
  //         ...item,
  //         x: Math.round(item.x),
  //         y: Math.round(item.y),
  //         w: Math.max(1, Math.round(item.w)),
  //         h: Math.max(1, Math.round(item.h)),
  //       }
  //     }
  //     return item
  //   })

  //   setLayout(snappedLayout)
  //   setIsDragging(false)
  // }, [])

  // const handleResizeStop = useCallback((layout, oldItem, newItem) => {
  //   // Ensure the item snaps perfectly to grid after resize
  //   const snappedLayout = layout.map((item) => {
  //     if (item.i === newItem.i) {
  //       return {
  //         ...item,
  //         w: Math.max(1, Math.round(item.w)),
  //         h: Math.max(1, Math.round(item.h)),
  //       }
  //     }
  //     return item
  //   })

  //   setLayout(snappedLayout)
  // }, [])

  //  const alertItemAdded = () => {
  //     const Alert = () => {
  //       return(
  //       <div className="inline-flex gap-4 text-emerald-500">
  //         <AnimatedCircleCheckmark />
  //         Item {nextId} added
  //         </div>
  //         )
  //     }
  //     toastAlert( <Alert /> );
  //     setTimeout(() => {
  //       closeAlert();
  //     }, 5000);
  //   };

  // const addItem = useCallback(() => {

  //   const newItem = {
  //     i: `n${nextId}`,
  //     x: (layout.length * 2) % COLUMNS,
  //     y: Number.POSITIVE_INFINITY,
  //     w: 8,
  //     h: 4,
  //     title: `Component ${nextId}`,
  //   }
  //   setLayout([...layout, newItem])
  //   setNextId(nextId + 1)
  //   AlertItemAdded(nextId);
  //   ToastAlertItemAdded(nextId);
  //   toast.custom((t) => (
  //     <div className="inline-flex gap-3 p-3 w-[300px] mb-12 rounded-md shadow-lg bg-black/80 backdrop-blur-md text-emerald-600">
  //       <span className="transition-all duration-1000 delay-[1s]"><AnimatedCircleCheckmark className="w-[48px] h-[48px]" /></span>
  //       <h1>Item {nextId} added</h1>
  //        <button className="absolute scale-75 -top-2 -right-2" onClick={() => toast.dismiss(t)}><AnimatedCircleX /></button>

  //     </div>
  //   ));
  //   toast(<AnimatedCircleCheckmark /> + `Item ${nextId} added`);
  // }, [layout, nextId])

  // const removeItem = useCallback(
  //   (itemId) => {
  //     setLayout(layout.filter((item) => item.i !== itemId))
  //     // Also remove from minimized items if it exists there
  //     setMinimizedItems(minimizedItems.filter((item) => item.id !== itemId))
  //   },
  //   [layout, minimizedItems],
  // )

  const updateItemTitle = useCallback(
    (itemId, newTitle) => {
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

  const loadLayout = useCallback((newLayout) => {
    setLayout(newLayout)
    setIsDrawerOpen(false)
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
              w: COLUMNS,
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
    [layout, maximizedItem, previousLayout]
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
    [layout, minimizedItems]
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
    [layout, minimizedItems]
  )
  // document.addEventListener('DOMContentLoaded', function() {
  // document.getElementById("gridToggle").onclick = (event) => handleGridToggle;
  // });

  return (
    //   <div id="canvas1" className="absolute top-0 left-0 z-0 w-screen h-screen opacity-100 z-1 FadeIn">
    //   <WallpaperMain />
    //   </div>
    //   <div id="canvas2"className="absolute top-0 left-0 w-screen h-screen z-2 opacity-30 FadeIn">
    // <ShaderToyBG />
    // </div>      <RaycastCMDK handleSelect={handleSelect} />    <MainList />
    // <ControlComponents />    </Page>
    <CommentPage>
      <ContextMenu>
        <ContextMenuTrigger>
          <SidebarProvider>
            <SidebarDemo />
            <SidebarInset>
              {/* <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12"> */}
              {/* <div className="flex items-center gap-2 px-4"> */}
              {/* <InteractiveGridPattern /> */}
              {/* <Breadcrumb>
               <BreadcrumbList>
                 <BreadcrumbItem className="hidden md:block">
                   <BreadcrumbLink href="#">
                     Building Your Application
                   </BreadcrumbLink>
                 </BreadcrumbItem>
                 <BreadcrumbSeparator className="hidden md:block" />
                 <BreadcrumbItem>
                   <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                 </BreadcrumbItem>
               </BreadcrumbList>
             </Breadcrumb> */}
              {/* </div> */}
              {/* <div className="flex justify-between gap-2 px-4 mb-4"> */}
              {/* <div className="flex items-center space-x-4"> */}
              {/* <SidebarTrigger className="-ml-1" /> */}
              {/* <Separator orientation="vertical" className="h-4 mr-2" /> */}
              {/* <Button
          onClick={addFolder}
          size="xs"
          variant="outline"
          className="px-4 py-2 text-white transition-colors bg-blue-500 rounded-md a z-100 bsolute top-2 left-18 hover:bg-blue-600"
        >
          Add Window
        </Button> */}
              {/* <Button size="xs" onClick={addItem}>Add Component</Button> */}
              {/* <Button size="xs" onClick={addWindow}>Add Component</Button> */}
              {/* <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <DrawerTrigger asChild>
              <Button size="xs" variant="outline">Save/Load Layout</Button>
             
            </DrawerTrigger>
            <DrawerContent>
              <LayoutDrawer currentLayout={layout} onLoadLayout={loadLayout} />
            </DrawerContent>
          </Drawer> */}
              {/* </div> */}
              {/* <div className="inline-flex items-center space-x-4"> */}
              {/* <span className="relative flex items-center">
          <GridColumns gridCols={cols} />
          </span> */}
              {/* <span className="absolute -mt-[60px] ml-[81%] flex items-center"> */}
              {/* <NewWidget/> */}
              {/* <TabbedWindowManager /> */}
              {/* <Button className="border-2 border-zinc-200"variant="ghost" size="icon" onClick={addItem}> */}

              {/* <Button variant="default" id="themeToggle" className="border-2 border-zinc-200 st-sunMoonThemeToggleBtn hover:bg-zinc-200"> */}
              {/* <SwitchTheme
              width={32}
              height={32}
            /> */}
              {/* </Button> */}
              {/* </Button> */}

              {/* </span> */}
              {/* <Button size="lg" variant="default">
        <MiniIconSelector selectedIcon={selectedIcon} onSelectIcon={setSelectedIcon} />
        </Button> */}
              {/* <span id="gridToggle" className="absolute -top-[18px] right-[72px] scale-150 text-gradient-to-tr from-neutral-9500 from-25% via-red-500 via-50% to-neutral-950 to-100% flex items-center" onClick={!showGrid ? handleGridToggle : handleGridToggle  }> */}
              {/* <AnimatedGridToggle
          width={12}
          height={12}
          checked={showGrid}
          // onChange={handleGridToggle}
          // onClick={handleGridToggle}
          /> */}
              {/* <div className="flex items-center space-x-3">
            <ColumnAdjuster columns={cols} onColumnsChange={handleColumnsChange} />
            <ThemeToggle />
            <div className="flex items-center space-x-2">
              <SmoothSwitch id="show-grid" checked={showGrid} onChange={(checked: boolean) => setShowGrid(!checked)} />
              <Label htmlFor="show-grid">Show Grid</Label>
            </div>
          </div> */}

              {/* <GridIcon 
            width={12}
            height={12}
            strokeWidth={6}
            stroke="#00bba7"
            fill="currentColor"
            id="show-grid"
            checked={showGrid}
            onCheckedChange={setShowGrid} /> */}
              {/* <Label htmlFor="show-grid">Show Grid</Label> */}
              {/* </span> */}
              {/* </div>
      </div> */}
              {/* </header> */}
              {/* <DndContext onDragEnd={handleDragEnd}>
    <div className="h-full p-4 pt-0 -mt-3">
      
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
          isDraggable={!maximizedItem}
          isResizable={!maximizedItem}
          compactType={null}
          preventCollision={false}
          margin={[0, 0]}
          containerPadding={[0, 0]}
          useCSSTransforms={true}
        >
 */}

              {/* <DndContext onDragEnd={handleDragEnd}>
            
            <div className="relative w-full h-screen overflow-hidden bg-gray-800">
              {windows.map((window) => (
                <Window
                  key={window.id}
                  id={window.id}
                  initialTitle={window.title}
                  onClose={handleClose}
                  style={{
                    left: `${window.position.x}px`,
                    top: `${window.position.y}px`,
                  }}
                >
                  {window.content}
                </Window>
              ))}
              <Button
                onClick={addWindow}
                variant="secondary"
                size="xs"
                className="absolute px-4 py-2 text-white transition-colors bg-blue-500 rounded-md bottom-4 right-4 hover:bg-blue-600"
              >
                Add Window
              </Button>
             
            </div>
          </DndContext> */}

              {/* 
          {layout.map((item) => (
            <div key={item.i} className="h-full grid-item" data-grid-item={item.i}>
              <ResizableWindow />
              <GridItem
                id={item.i}
                title={item.title}
                onRemove={() => removeItem(item.i)}
                onTitleChange={(newTitle) => updateItemTitle(item.i, newTitle)}
                onMaximize={() => handleMaximize(item.i)}
                onMinimize={() => handleMinimize(item.i)}
              />
              <BatteryAnimatedIcon />
            </div>
          ))}

        </ResponsiveGridLayout>
         <div>
          <DynamicIslandTodo/>
        </div>
        <div>
          <DockAnimation/>
        </div>
        <TabbedWindowManager />
        <GlassIconsDemo />
        <GlassFolder icon="lu/LuAccessibility" color="blue" label="handicapped" />
        <GlassmorphismDock />
      </div>
      
      Minimized Items Bar
        {minimizedItems.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 z-10 flex p-1 bg-gray-100 border-0 dark:bg-transparent mb-11">
            {minimizedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center px-3 py-1 mx-1 bg-white border cursor-pointer rounded-t-md hover:bg-gray-50 dark:bg-black/60 dark:hover:bg-black/80 dark:border-zinc-800"
                onClick={() => handleRestore(item.id)}
              >
                <span className="text-xs truncate max-w-[150px]">{item.title}</span>
                <button
                  className="ml-2 text-gray-400 hover:text-red-500"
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
        <div>
     <TaskBar />
     </div>
    </div>
  </DndContext> */}
              {/* <Page/> */}
              {/* <LogoOutline/> */}

              <SwitchModeButton />
              <span className="-z-1">
                <GridLayoutComponent />

                {/* <SimpleGrid/> */}
              </span>
              {/* <div className="absolute right-48 bottom-24"> <ThemeToggle/></div> */}
              <div className="absolute top-[175px] left-[72px] z-50">
                {/* <FolderSystem /> */}
              </div>
              <div className="absolute right-24 bottom-24">
                <ExpandingIconMenu />
              </div>

              {/* <CommentSystem /> */}
              <span className="z-10">
                <TaskBar />
              </span>
              {/* <BackgroundGrid/> */}

              {/* <div className="w-100vw h-100vh">
<WindowManager key={""} id={""}  initialTitle={""} onClose={function (id: string): void {
            throw new Error("Function not implemented.");
          } } style={undefined} children={""} x={0} y={0} />
</div> */}
            </SidebarInset>
          </SidebarProvider>
        </ContextMenuTrigger>
        <PreviewMacOsContextMenu />
      </ContextMenu>
    </CommentPage>
  )
}
