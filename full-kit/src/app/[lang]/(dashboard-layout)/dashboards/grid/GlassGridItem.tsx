"use client"

import React, { JSX, ReactNode, useEffect, useRef, useState } from "react"
import { useAlert } from "@/hook/AlertContext"
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  // PointerSensor,
  MouseSensor,
  TouchSensor,
  UniqueIdentifier,
  closestCenter,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import {
  motion,
  useAnimation,
  useDragControls,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion"
// import StatusBadge from "@/app/app/components/widgets/dndKit/v0/status-badges/status-badge"
import { set } from "lodash"
import { Resizable } from "re-resizable"
import {
  Grip,
  Maximize2,
  Minimize2,
  Plus,
  Settings,
  Type,
  X,
  Youtube,
} from "lucide-react"
import { IconType } from "react-icons"

import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core"

import PointerSensor from "./lib/dndPointerSensor"
import CustomPointerSensor from "./lib/dndPointerSensor"
import CustomPointerSensorOptions from "./lib/dndPointerSensor"

import ShiningDiv from "@/components/ui/animata/button/shining-div"
import BarChart from "@/components/ui/animata/graphs/bar-chart"
import LockToggleButton from "@/components/ui/auiverse/lock-toggle-button"
import SimpleLockSwitch from "@/components/ui/auiverse/simple-lock-switch"
import { Button } from "@/components/ui/button"
import DynamicWindowSettings from "@/components/ui/cuicui/ui/cuicui/application-ui/settings/dynamic-settings/window.variant"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  FloatingInput,
  FloatingLabel,
  FloatingLabelInput,
} from "@/components/ui/extension/floating-label-input"
import GlassIcons from "@/components/ui/icons/glass/glass-icons"
import { Input } from "@/components/ui/input"
import { CopyButton } from "./components/inputs/copy-button"
import CopyComponentId from "./components/inputs/copy-component-id"
import CopyInput from "./components/inputs/copy-input"
import TitleInput from "./components/inputs/expanding-icon-input"
import { InputWithLabel } from "./components/inputs/input-with-label"
import BookmarkItem from "./components/item-content/BookmarkItem"
import FolderView from "./components/item-content/FolderView"
// import GridContent from './GridContent';
import GridContent from "./components/item-content/GridContent"
import DragCorner from "./components/resizable-window/ui/resize-handle"
import TailwindAdvancedEditor from "@/components/novel/components/tailwind/advanced-editor"
import ShiningSettings from "@/components/widgets/components/draggable/SettingsBar"

/**
 * GridItem component represents a single item in the dashboard grid.
 * It contains a title, a list of tabs, and a content area.
 * The title can be edited by clicking on it.
 * The tabs can be added, removed, and renamed.
 * The content area can contain different types of content, such as a YouTube video or a text editor.
 */
interface Tab {
  id: string
  title: string
  content: {
    type: string
    data: any
  } | null
}

// 1. Add new types for grid items
export type GridItemType = "window" | "bookmark" | "folder"

export interface BookmarkContent {
  id: string
  type: "bookmark"
  title: string
  url: string
  favicon?: string
  folder?: FolderContent
}

export interface FolderContent {
  id: string
  type: "folder"
  title: string
  children: (BookmarkContent | FolderContent)[]
}

export interface WindowContent {
  id: string
  type: "window"
  title: string
  tabs: Array<string>
  color: string
  icon: ReactNode
  children: (WindowContent | null | undefined)[]
}

export type GridItemContent =
  | BookmarkContent
  | FolderContent
  | WindowContent
  | null

/**
 * Props for the GridItem component.
 * id: unique identifier for the item
 * title: initial title of the item
 * onRemove: callback to remove the item
 * onTitleChange: callback to change the title of the item
 * onMaximize: callback to maximize the item
 * onMinimize: callback to minimize the item
 */
export interface GlassGridItemProps {
  id: string
  title: string
  type: GridItemType
  content?: GridItemContent
  onRemove?: () => void
  onTitleChange?: (newTitle: string) => void
  onMaximize?: () => void
  onMinimize?: () => void
  onMoveItem?: (itemId: string, destFolderId: string) => void
  icon?: IconType
  cellSize?: number
  data?: any
  onDataChange?: (newData: any) => void
  allItems?: any[]
}

export default function GlassGridItem(props: GlassGridItemProps) {
  if (props.type === "window") {
    /**
     * State variables
     */
    const [isHeaderVisible, setIsHeaderVisible] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const initialTitle = props.title
    const [editedTitle, setEditedTitle] = useState(initialTitle)
    const [tabs, setTabs] = useState<Tab[]>([
      { id: "1", title: "Home", content: null },
    ])
    const [activeTabId, setActiveTabId] = useState("1")
    const [isAddingTab, setIsAddingTab] = useState(false)
    const [newTabTitle, setNewTabTitle] = useState("")
    const containerRef = useRef<HTMLDivElement>(null)
    const newTabInputRef = useRef<HTMLInputElement>(null)
    const [options, setOptions] = useState<boolean>(false)
    const controls = useDragControls()
    const [isLocked, setIsLocked] = useState(false)
    const [miniIcon, setMiniIcon] = useState("")
    const [selectedIcon, setSelectedIcon] = useState("")
    const [isOpen, setIsOpen] = useState(false)
    const [status, setStatus] = useState("draft")
    const { attributes, listeners, setNodeRef } = useDraggable({
      id: props.id,
      disabled: isLocked,
    })
    const [size, setSize] = useState({ width: 500, height: 400 })
    const cellSize = props.cellSize || 32

    const handleIconSelect = (icon: string) => {
      setSelectedIcon(icon)
      setMiniIcon(icon)
    }
    const items = [{ icon: <Plus />, color: "blue", label: "Files" }]
    // update with your own icons and colors
    // const items = [
    //   { icon: <Plus />, color: 'blue', label: 'Files' },
    //   { icon: <Plus  />, color: 'purple', label: 'Books' },
    //   { icon: <Plus  />, color: 'red', label: 'Health' },
    //   { icon: <Plus  />, color: 'indigo', label: 'Weather' },
    //   { icon: <Plus  />, color: 'orange', label: 'Notes' },
    //   { icon: <Plus  />, color: 'green', label: 'Stats' },
    // ];

    function handleStatusChange() {}

    const interactiveTags = [
      "textarea",
      "input",
      "button",
      "Button",
      "select",
      "option",
      "optgroup",
      "video",
      "audio",
      "image",
      "img",
      "form",
    ]
    const isInteractive = (el: HTMLElement) => {
      if (el.isContentEditable) return true
      return interactiveTags.includes(el.tagName.toLowerCase())
    }
    const isNotInteractive = (el: HTMLElement) => !isInteractive(el)
    const sensors = useSensors(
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
          delay: 500,
        },
        isDraggableElement: isNotInteractive,
      }),
      //  useSensor(PointerSensor, {
      //    activationConstraint: {
      //      distance: 10,
      //      tolerance: 5,
      //      delay: 500
      //    },
      //    isDraggableElement: isNotInteractive,
      //  } as CustomPointerSensorOptions),
      useSensor(TouchSensor),
      useSensor(KeyboardSensor)
    )

    /**
     * Effect hook to focus on the new tab input field when adding a new tab
     */
    useEffect(() => {
      if (isAddingTab && newTabInputRef.current) {
        newTabInputRef.current.focus()
      }
    }, [isAddingTab])

    /**
     * Function to handle title changes
     */
    const handleTitleChange = () => {
      props.onTitleChange && props.onTitleChange(editedTitle)
      setIsEditing(false)
    }

    /**
     * Function to handle adding a new tab
     */
    const handleAddTab = () => {
      setIsAddingTab(true)
    }

    /**
     * Function to handle submitting a new tab
     */
    const handleNewTabSubmit = () => {
      if (newTabTitle.trim()) {
        const newTabId = `tab-${Date.now()}`
        setTabs([...tabs, { id: newTabId, title: newTabTitle, content: null }])
        setActiveTabId(newTabId)
        setNewTabTitle("")
      }
      setIsAddingTab(false)
    }

    /**
     * Function to handle clicking on a tab
     */
    const handleTabClick = (tabId: string) => {
      setActiveTabId(tabId)
    }

    /**
     * Function to handle removing a tab
     */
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

    /**
     * Function to handle renaming a tab
     */
    const handleTabRename = (tabId: string) => {
      const newTitle = prompt(
        "Enter new tab name:",
        tabs.find((tab) => tab.id === tabId)?.title
      )
      if (newTitle) {
        setTabs(
          tabs.map((tab) =>
            tab.id === tabId ? { ...tab, title: newTitle } : tab
          )
        )
      }
    }

    /**
     * Function to handle adding content to a tab
     */
    const handleAddContent = (type: string) => {
      setTabs(
        tabs.map((tab) =>
          tab.id === activeTabId
            ? {
                ...tab,
                // content: {
                //   type: type === "text" ? "text editor" : type,
                //   data: type === "youtube" ?  "https://www.youtube.com/embed/dQw4w9WgXcQ" : null,
                // },
                content: {
                  type:
                    type === "text"
                      ? "text editor"
                      : type === "youtube"
                        ? "youtube"
                        : type === "chart"
                          ? "chart"
                          : type,
                  data:
                    type === "youtube"
                      ? "https://www.youtube.com/embed/dQw4w9WgXcQ"
                      : type === "chart"
                        ? "BarChartWidget"
                        : null,
                  title:
                    type === "text"
                      ? "New Text Editor"
                      : type === "youtube"
                        ? "New YouTube Video"
                        : type === "chart"
                          ? "New Bar Chart"
                          : null,
                },
              }
            : tab
        )
      )
    }

    function handleSettings() {
      setOptions(!options)
    }

    function startDrag(event: any) {
      controls.start(event)
    }

    function onDragStarts(event: any) {
      // Use the onDragStart event to prevent dragging propagation
      event.stopPropagation()
    }

    function handleLockToggle() {
      setIsLocked(!isLocked)
    }
    const LockButton = ({}) => {
      return (
        <span className="cursor-pointer" onClick={() => setOptions(!options)}>
          {options ? (
            <LockToggleButton checked={isLocked} onChange={handleLockToggle} />
          ) : (
            <LockToggleButton checked={isLocked} onChange={handleLockToggle} />
          )}
          {options}
        </span>
      )
    }

    /**
     * Active tab
     */
    const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0]

    /**
     * Render the component
     */
    return isOpen ? (
      <Resizable
        size={size}
        minHeight={cellSize}
        minWidth={cellSize}
        onResizeStop={(e, direction, ref, d) => {
          const snappedWidth = Math.round(ref.offsetWidth / cellSize) * cellSize
          const snappedHeight =
            Math.round(ref.offsetHeight / cellSize) * cellSize
          setSize({ width: snappedWidth, height: snappedHeight })
        }}
        handleStyles={{
          top: { display: "none" },
          left: { display: "none" },
          bottom: { display: "none" },
          right: { display: "none" },
          topRight: { display: "none" },
          bottomLeft: { display: "none" },
          topLeft: { display: "none" },
          bottomRight: { fill: "red" },
        }}
        handleClasses={{
          bottomRight:
            "w-4 h-4 rounded-full bg-primaryLight mr-3 mb-3 opacity-0",
        }}
      >
        <motion.div
          ref={containerRef}
          className="group h-full flex flex-col bg-black/60 backdrop-blur-md rounded shadow-md overflow-hidden active:scale-[1.01] active:drop-shadow-xl active:shadow-black transition-transform duration-300 ease-in-out border-2 border-zinc-800"
          onMouseEnter={() => setIsHeaderVisible(true)}
          onMouseLeave={() => setIsHeaderVisible(false)}
          onMouseDown={(e) => {
            if (!isNotInteractive(e.target as HTMLElement)) {
              startDrag(e)
            }
          }}
          onPointerDownCapture={(e) => {
            if (!isNotInteractive(e.target as HTMLElement)) {
              startDrag(e)
            }
          }}
        >
          {/* Header Section - only visible on hover/click */}
          <motion.div
            initial={{ opacity: 0, y: -50, x: 0, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, x: 0, scale: 0.8 }}
            transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            className={`grid-item-header gap-6 z-50 group absolute w-full transition-all duration-1000 bg-gray-200 dark:bg-black/60 ease-in-out h-0 ${isHeaderVisible ? "opacity-50 hover:opacity-100" : "opacity-0"}`}
            style={{
              height: isHeaderVisible ? "auto" : "0",
              overflow: "hidden",
            }}
          >
            {/* Title bar */}
            <div className="relative flex justify-between grid-flow-row-dense gap-4 bg-gray-100 border-b bgr dark:bg-black/60 group-hover:bg-gray-200 dark:group-hover:bg-black/60 backdrop-blur-sm dark:border-b-zinc-800 ">
              <div className="relative top-1 left-[5px] z-50">
                {/* <button */}
                <div
                  ref={setNodeRef}
                  {...listeners}
                  {...attributes}
                  onMouseDown={startDrag}
                  onPointerDownCapture={startDrag}
                  className="hover:text-emerald-500 hover:cursor-move"
                >
                  <Grip id={props.id} width={24} height={24} />
                </div>
                {/* </button> */}
              </div>
              {/* {isEditing ? (
                <Input
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  onBlur={handleTitleChange}
                  onKeyPress={(e) => e.key === "Enter" && handleTitleChange()}
                  autoFocus
                  className="flex-grow h-6 text-sm mr-22"
                />
              ) : (
                <h3 className="flex-grow pl-12 ml-12 text-sm font-medium cursor-pointer" onClick={() => setIsEditing(true)}>
                  {props.title}
                </h3>
              )} */}
              {/* <StatusBadge status={status} onStatusChange={handleStatusChange} /> */}
              <div
                className="relative left-0 block w-full rounded-md"
                ref={containerRef}
                onMouseDown={(e) => e.stopPropagation()}
                onPointerDownCapture={(e) => e.stopPropagation()}
              >
                <div className="inline-flex">
                  <div className="relative top-1 ml-[0px]">
                    {/* <InputWithLabel /> */}
                    <FloatingInput
                      id="floating-customize"
                      className="ml-0 bg-transparent hover:bg-neutral-700 rounded-lg flex shadow-sm rounded-none copy-text min-h-[28px] max-h-[28px] min-w-full h-[28px] w-[150px] border-1 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0"
                    />
                    <FloatingLabel
                      htmlFor="floating-customize"
                      className="inline-flex bg-transparent field-sizing-content"
                      placeholder={initialTitle}
                      value={editedTitle || initialTitle}
                      onChange={(e) => setEditedTitle(e.target.value)}
                      onBlur={handleTitleChange}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleTitleChange()
                      }
                      autoFocus
                    >
                      Title
                    </FloatingLabel>
                  </div>
                  <div className="absolute right-0 flex space-x-1 bg-gray-200 dark:bg-transparent">
                    <button
                      title="handleLockToggle"
                      onClick={handleLockToggle}
                      className="p-1 text-gray-500 transition-all duration-1000 ease-in-out scale-75 hover:text-gray-700 hover:bg-gray-200 dark:bg-transparent"
                    >
                      <SimpleLockSwitch />
                    </button>
                    <button
                      title="onSettings"
                      onClick={handleSettings}
                      className="p-1 text-gray-500 rounded-md hover:text-gray-700 hover:bg-gray-200 dark:bg-transparent dark:hover:text-emerald-500 hover:scale-[1.25]"
                    >
                      <Settings size={14} />
                    </button>
                    <button
                      title="onMinimize"
                      onClick={props.onMinimize}
                      className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-200 dark:bg-transparent dark:hover:text-emerald-500 hover:scale-[1.25]"
                    >
                      <Minimize2 size={14} />
                    </button>
                    <button
                      title="onMaximize"
                      onClick={props.onMaximize}
                      className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-200 dark:bg-transparent dark:hover:text-emerald-500 hover:scale-[1.25]"
                    >
                      <Maximize2 size={14} />
                    </button>
                    <button
                      title="onRemove"
                      onClick={() => setIsOpen(!isOpen)}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="p-1 text-gray-500 hover:text-red-500 hover:bg-gray-200 dark:bg-transparent dark:hover:text-rose-500 hover:scale-[1.25]"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center overflow-x-auto bg-transparent border-b dark:border-b-zinc-800 dark:bg-black/60 dark:group-hover:bg-black/60 backdrop-blur-md group-hover:drop-shadow-lg">
                  {tabs.map((tab) => (
                    <div
                      key={tab.id}
                      className={`flex items-center px-3 py-1 text-xs border-r border-t border-l rounded-t-md dark:border-zinc-800 dark:border-l-zinc-900 cursor-pointer ${activeTabId === tab.id ? "bg-zinc-950 dark:bg-zinc-950 font-medium" : "bg-transparent hover:bg-transparent"}`}
                      onClick={() => handleTabClick(tab.id)}
                    >
                      <span className="mr-2 truncate max-w-[100px]">
                        {tab.title}
                      </span>
                      <button
                        onClick={(e) => handleTabRemove(tab.id, e)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}

                  {isAddingTab ? (
                    <div className="flex items-center px-3 bg-black/80">
                      <Input
                        ref={newTabInputRef}
                        value={newTabTitle}
                        onChange={(e) => setNewTabTitle(e.target.value)}
                        onBlur={handleNewTabSubmit}
                        onKeyPress={(e) =>
                          e.key === "Enter" && handleNewTabSubmit()
                        }
                        // className="w-24 h-5 text-xs bg-transparent dark:active:border-0 dark:active:ring-0 dark:active:outline-0 dark:focus:border-0 dark:focus:ring-0 dark:focus:outline-0 active:border-0 factive:ring-0 active:outline-0 focus:border-0 focus:ring-0 focus:outline-0"
                        className="w-24 h-5 text-xs ml-0 bg-transparent flex shadow-sm rounded-none copy-text min-h-[28px] max-h-[28px] min-w-full border-1 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0"
                        placeholder="Tab name"
                      />
                    </div>
                  ) : (
                    <button
                      title="handleAddTab"
                      onClick={handleAddTab}
                      className="px-2 py-1 text-gray-500 hover:bg-transparent"
                    >
                      <Plus size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content Section */}
          <div className="flex-grow p-2 mt-16 overflow-auto">
            {/* <ShiningSettings /> */}
            {activeTab.content ? (
              <div className="h-(calc(100% - 64px))">
                {/* {activeTab.content.type === "youtube" && (
                  <iframe
                    className="w-full h-full"
                    src={activeTab.content.data}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )} */}
                {tabs.map((tab) => (
                  <div key={tab.id}>
                    {tab.content && <GridContent content={tab.content} />}
                  </div>
                ))}
              </div>
            ) : (
              // Placeholder for when no content is added
              // You can replace this with a loading spinner or any other placeholder content

              <div className="flex items-center justify-center h-[80%] w-[80%] ml-auto mr-auto p-12 border-4 border-gray-600 border-dashed rounded-lg group">
                {/* {tabs.map((tab) => (
                  <div key={tab.id}>
                    {tab.content && tab.content.type === "text editor" ? (
                      <TailwindAdvancedEditor />
                    ) : (
                      // render other content types here
                      <div>Other content type</div>
                    )}
                  </div>
                ))} */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-16 h-16 rounded-full"
                    >
                      <Plus size={48} className="text-gray-600" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-black/60 backdrop-blur-md text zinc-600 outline-2 outline-dashed outline-zinc-800 outline-offset-16 group-has-[span]:hover:bg-black/90">
                    <DropdownMenuItem
                      onClick={() => handleAddContent("youtube")}
                    >
                      <Youtube className="w-4 h-4 mr-2" />
                      <span>YouTube Video</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleAddContent("text editor")}
                    >
                      <Type className="w-4 h-4 mr-2" />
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
          <div className="absolute inline-flex bottom-1 left-2 bottomLeft text-[8px] text-zinc-600 gap-8  w-content align-middle">
            {/* <CopyComponentId componentId={`Component ID: ` + id + ``}/> */}
            {/* <CopyInput componentId={`Component ID: ` + id + ``}/> */}
            <span className="">{props.id}</span>
            <span
              className="mb-3"
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDownCapture={(e) => e.stopPropagation()}
            >
              <CopyButton
                text={props.id}
                className="text-zinc-600 hover:text-rose-500"
              />
            </span>
          </div>
          <div className="absolute bottom-0 right-0 bottomRight text-zinc-500">
            <DragCorner />
          </div>
        </motion.div>
      </Resizable>
    ) : (
      <div
        style={{ height: "600px", position: "relative" }}
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer"
      >
        <GlassIcons items={items} className="custom-class" />
      </div>
    )
  }
  if (props.type === "bookmark") {
    return <BookmarkItem {...props} />
  }
  if (props.type === "folder") {
    return <FolderView {...props} />
  }
  return null
}

const CloseIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-circle-x"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  )
}

const EditTitle = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-whole-word"
    >
      <circle cx="7" cy="12" r="3" />
      <path d="M10 9v6" />
      <circle cx="17" cy="12" r="3" />
      <path d="M14 7v8" />
      <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
    </svg>
  )
}

const DragHandle = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-grip"
    >
      <circle cx="12" cy="5" r="1" />
      <circle cx="19" cy="5" r="1" />
      <circle cx="5" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
      <circle cx="19" cy="19" r="1" />
      <circle cx="5" cy="19" r="1" />
    </svg>
  )
}

const CornerIcon = () => {
  return (
    <span className="rotate-45">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-chevron-up"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </span>
  )
}
