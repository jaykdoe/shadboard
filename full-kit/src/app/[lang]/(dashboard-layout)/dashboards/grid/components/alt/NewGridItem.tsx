"use client"

import React from "react"
import { JSX } from 'react';
import { useState, useRef, useEffect } from "react"
import {
  X,
  Maximize2,
  Minimize2,
  Plus,
  Type,
  Youtube,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FloatingInput, FloatingLabel, FloatingLabelInput } from "@/components/extension/floating-label-input";
import TailwindAdvancedEditor from "@/components/novel/components/tailwind/advanced-editor";
// import GridContent from './GridContent';
import GridContent from "./components/item-content/GridContent";
import DragCorner from "./components/resize-handle";
import TitleInput from "./components/inputs/expanding-icon-input";
import CopyInput from "./components/inputs/copy-input";
import CopyComponentId from "./components/inputs/copy-component-id";
import { CopyButton } from "./components/inputs/copy-button";
import { useAlert } from "@/app/hook/AlertContext"
import DynamicWindowSettings from "@/components/cuicui/ui/cuicui/application-ui/settings/dynamic-settings/window.variant";
import LockToggleButton from "@/components/auiverse/lock-toggle-button"
import {  motion ,useAnimation, useInView, useMotionValue, useSpring, useDragControls } from "framer-motion"
import SimpleLockSwitch from "@/components/auiverse/simple-lock-switch"
import ShiningSettings from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/SettingsBar"
import ShiningDiv from "@/components/animata/button/shining-div"
import GridItemHeader from './GridItemHeader';
import { Resizable } from "re-resizable";
import { Bar, BarChart } from "recharts"
 
import { ChartConfig, ChartContainer } from "@/components/ui/chart"
// import ResizableWindow from "@/app/dashboard/components/resizable-window/resizable-window-item"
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

/**
 * Props for the GridItem component.
 * id: unique identifier for the item
 * title: initial title of the item
 * onRemove: callback to remove the item
 * onTitleChange: callback to change the title of the item
 * onMaximize: callback to maximize the item
 * onMinimize: callback to minimize the item
 */
interface GridItemProps {
  id: string
  title: string
  onRemove: () => void
  onTitleChange: (newTitle: string) => void
  onMaximize?: () => void
  onMinimize?: () => void
}

export default function GridItem({
  id,
  title,
  onRemove,
  onTitleChange,
  onMaximize,
  onMinimize,
}: GridItemProps) {
  /**
   * State variables
   */
  const [isHovered, setIsHovered] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [tabs, setTabs] = useState<Tab[]>([{ id: "1", title: "Home", content: null }]);
  const [activeTabId, setActiveTabId] = useState("1");
  const [isAddingTab, setIsAddingTab] = useState(false);
  const [newTabTitle, setNewTabTitle] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const newTabInputRef = useRef<HTMLInputElement>(null);
  const [options, setOptions] = useState<boolean>(false);
  const controls = useDragControls();
  const [isLocked, setIsLocked] = useState(false);

    /**
   * Chart data
   */
  const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
  ]
   
  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "#2563eb",
    },
    mobile: {
      label: "Mobile",
      color: "#60a5fa",
    },
  } satisfies ChartConfig
   
  const ChartWidget = () => {
    return (
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={chartData}>
          <Bar dataKey="desktop" fill="#2dd4bf" radius={4} />
          <Bar dataKey="mobile" fill="#f43f5e" radius={4} />
        </BarChart>
      </ChartContainer>
    )
  }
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
    onTitleChange(editedTitle)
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
    const newTitle = prompt("Enter new tab name:", tabs.find((tab) => tab.id === tabId)?.title)
    if (newTitle) {
      setTabs(tabs.map((tab) => (tab.id === tabId ? { ...tab, title: newTitle } : tab)))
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
              content: {
                type: type === "text" ? "text editor" : type,
                data: type === "youtube" ?  "https://www.youtube.com/embed/dQw4w9WgXcQ" : null,
                chartData: type === "chart" ? <ChartWidget/> : null,
              },
            }
          : tab,
      ),
    )
  }

  
  function startDrag(event: any) {
    controls.start(event);
  }
 
  function onDragStarts(event: any) {
    // Use the onDragStart event to prevent dragging propagation
    event.stopPropagation();
   };

   function handleLockToggle() {
    setIsLocked(!isLocked);
   }
  const LockButton = ({}) => {
    
    return (
      <span className="cursor-pointer" onClick={() =>setOptions(!options)}>
        {options ? <LockToggleButton checked={isLocked} onChange={handleLockToggle} /> : <LockToggleButton checked={isLocked} onChange={handleLockToggle} />}
        </span>
    );
  };
  

  /**
   * Active tab
   */
  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0]

  


  /**
   * Render the component
   */
  return (
    // <ResizableWindow>
      <div 
        className="relative group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          // Only hide if neither the header nor the grid item is hovered
          if (!isHeaderHovered) {
            const timer = setTimeout(() => {
              if (!isHeaderHovered) {
                setIsHovered(false);
                setIsHeaderVisible(false);
              }
            }, 1500); // 300ms delay before hiding
            return () => clearTimeout(timer);
          }
        }}
      >
        <GridItemHeader
          title={isEditing ? editedTitle : title}
          onRemove={onRemove}
          onTitleChange={onTitleChange}
          onMaximize={onMaximize}
          onMinimize={onMinimize}
          isVisible={isHovered || isHeaderHovered}
          onHoverStateChange={setIsHeaderHovered}
          isEditing={isEditing}
          onEditChange={setIsEditing}
          editedTitle={editedTitle}
          onEditedTitleChange={setEditedTitle}
          onTitleSubmit={() => {
            onTitleChange(editedTitle);
            setIsEditing(false);
          }}
          onLockToggle={handleLockToggle}
          isLocked={isLocked}
        />
        <motion.div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Resizable>
          <motion.div
            ref={containerRef}
            className="group min-h-content h-full flex flex-col bg-zinc-950/60 backdrop-blur-md border-2 border-black rounded shadow-md overflow-hidden active:scale-[1.01] active:drop-shadow-xl active:shadow-black transition-transform duration-300 ease-in-out"
            onMouseEnter={() => {
              setIsHovered(true);
              setIsHeaderVisible(true);
            }}
            onMouseLeave={() => {
              // Only hide if the header is not hovered
              if (!isHeaderHovered) {
                const timer = setTimeout(() => {
                  if (!isHeaderHovered) {
                    setIsHovered(false);
                    setIsHeaderVisible(false);
                  }
                }, 15000); // 300ms delay before hiding
                return () => clearTimeout(timer);
              }
            }}
            onPointerDownCapture={options ? (
              e => e.stopPropagation()
              ) : (
              startDrag
              )}
          >
            









            
            {/* Tabs Section */}
            <div className="flex items-center overflow-x-auto bg-transparent border-b bg-zinc-400 text-zinc-800 dark:border-b-zinc-800 dark:bg-black/60 dark:group-hover:bg-black/60 backdrop-blur-md group-hover:drop-shadow-lg">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  className={`flex items-center px-3 py-1 text-xs border-r dark:border-r-zinc-800 cursor-pointer ${
                    activeTabId === tab.id ? "bg-transparent font-medium" : "bg-transparent hover:bg-transparent"
                  }`}
                  onClick={() => handleTabClick(tab.id)}
                >
                  <span className="mr-2 truncate max-w-[100px]">{tab.title}</span>
                  <button 
                    onClick={(e) => handleTabRemove(tab.id, e)} 
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}

              {isAddingTab ? (
                <div className="flex items-center px-3 py-1 bg-black/80">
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
                <Button 
                  onClick={handleAddTab} 
                  className="px-8 py-1 text-gray-500 hover:bg-transparent"
                >
                  <Plus size={14} />
                </Button>
              )}
            </div>

            {/* Main Content Section */}
              {/* <Resizable
  className="flex-grow"
  defaultSize={{ height: 300 }} // Set an initial height
  minWidth={200}
  minHeight={100} // Reduce the minimum height
  maxWidth="90vw"
  maxHeight="90vh"
  enable={{ right: true, bottom: true }}
  handleComponent={{
    right: <DragHandle />,
    bottom: <DragHandle />,
    bottomRight: <CornerIcon />,
  }}
  onResizeStart={onDragStarts}
  onResizeStop={(e, direction, ref) => {
    const newWidth = ref.style.width;
    const newHeight = ref.style.height;
    console.log("New width:", newWidth, "New height:", newHeight);
  }}
  onResize={(e, direction, ref) => {
    const newWidth = ref.style.width;
    const newHeight = ref.style.height;
  }}
> */}
            <div className="relative flex-grow w-full h-full p-2 overflow-auto">
              {/* <ShiningSettings /> */}

              {activeTab.content ? (
                <div className="h-full">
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
                  {activeTab?.content && (
                    <div key={activeTab.id}>
                      <GridContent content={activeTab.content} />
                    </div>
                  )}
                </div>
              ) : (
                // Placeholder for when no content is added
                // You can replace this with a loading spinner or any other placeholder content


                <div className="flex items-center justify-center h-full border-2 border-gray-600 border-dashed rounded-lg group">
                  {activeTab?.content?.type === "text editor" ? (
                    <TailwindAdvancedEditor />
                  ) : activeTab?.content?.type === "youtube" ? (
                    <div className="w-full h-full">
                      <iframe
                        className="w-full h-full"
                        src={activeTab.content.data}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  ) : null}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full">
                        <Plus size={48} className="text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-black/60 backdrop-blur-md text zinc-600 outline-2 outline-dashed outline-zinc-800 outline-offset-16 group-has-[span]:hover:bg-black/90">
                      <DropdownMenuItem onClick={() => handleAddContent("youtube")}>
                        <Youtube className="w-4 h-4 mr-2" />
                        <span>YouTube Video</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAddContent("text editor")}>
                        <Type className="w-4 h-4 mr-2"/>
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
            <div className="absolute bottom-0 right-0 bottomRight text-zinc-500">
              <DragCorner />
            </div>
{/* </Resizable> */}

          </motion.div>
          </Resizable>
        </motion.div>
      </div>
    // </ResizableWindow>
  )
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
        className="lucide lucide-circle-x">
            <circle cx="12" cy="12" r="10"/>
            <path d="m15 9-6 6"/>
            <path d="m9 9 6 6"/>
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
        className="lucide lucide-whole-word">
            <circle cx="7" cy="12" r="3"/>
            <path d="M10 9v6"/>
            <circle cx="17" cy="12" r="3"/>
            <path d="M14 7v8"/>
            <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"/>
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
        className="lucide lucide-grip">
            <circle cx="12" cy="5" r="1"/>
            <circle cx="19" cy="5" r="1"/>
            <circle cx="5" cy="5" r="1"/>
            <circle cx="12" cy="12" r="1"/>
            <circle cx="19" cy="12" r="1"/>
            <circle cx="5" cy="12" r="1"/>
            <circle cx="12" cy="19" r="1"/>
            <circle cx="19" cy="19" r="1"/>
            <circle cx="5" cy="19" r="1"/>
    </svg>
    )
  }

  const CornerIcon = () => {
    return (
    <span className="rotate-45">
        <svg xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-chevron-up">
                <path d="m18 15-6-6-6 6"/>
        </svg>
    </span>
    )
  }