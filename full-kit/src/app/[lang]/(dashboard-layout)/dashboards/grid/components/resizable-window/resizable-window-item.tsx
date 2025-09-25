import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  ReactNode,
} from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronUp, Maximize, Minimize } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import {useDraggable} from '@dnd-kit/core';
import DragCorner from "@/app/dashboard/components/resize-handle";
import TitleInput from "@/app/dashboard/components/inputs/expanding-icon-input";
import { CopyButton } from "@/app/dashboard/components/inputs/copy-button";
import { useAlert } from "@/app/hook/AlertContext"
import { FloatingInput, FloatingLabel, FloatingLabelInput } from "@/components/extension/floating-label-input";
import DynamicWindowSettings from "@/components/cuicui/ui/cuicui/application-ui/settings/dynamic-settings/window.variant";
import { motion, AnimatePresence } from "framer-motion";

interface ResizableWindowProps {
  id: string;
  initialTitle: string;
  onClose: (id: string) => void;
  key: string;
  style: React.CSSProperties;
  children: ReactNode;
  title?: string;
  className?: string;
  defaultPosition?: { x: number; y: number };
  onPositionChange?: (position: { x: number; y: number }) => void;
  onFullScreenChange?: (isFullScreen: boolean) => void;
  onMinimizeChange?: (isMinimized: boolean) => void;
  onTitleChange: (newTitle: string) => void;
  onRemove: () => void;
  width?: string;
  height?: string;
  fullScreenWidth?: string;
  fullScreenHeight?: string;
  maximizeButton?: ReactNode;
  minimizeButton?: ReactNode;
  restoreButton?: ReactNode;
  headerContent?: ReactNode;
}

type ResizeHandle = "s" | "e" | "w" | "se" | "sw" | null;

const ResizableWindow: React.FC<ResizableWindowProps> = ({
  id,
  children,
  title,
  className = "bg-black/70",
  defaultPosition = { x: 500, y: 500 },
  onPositionChange,
  onFullScreenChange,
  onMinimizeChange,
  onTitleChange,
  onRemove,
  width = "w-64",
  height = "auto",
  fullScreenWidth = "100%",
  fullScreenHeight = "100%",
  headerContent,
  maximizeButton = <Maximize size={20} />,
  minimizeButton = <Minimize size={20} />,
  restoreButton = (
    <Button className="max-w-sm cursor-pointer !justify-start">
      <span className="truncate">Restore {title}</span>
      <ChevronUp className="" />
    </Button>
  ),
}) => {
  const [position, setPosition] = useState(defaultPosition);
  const [lastPosition, setLastPosition] = useState(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState<ResizeHandle>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [customSize, setCustomSize] = useState<{
    width?: number;
    height?: number;
  }>({ width: 384 });
  const cardRef = useRef<HTMLDivElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const initialTitle = title;
  const { openAlert, toastAlert, closeAlert }: any = useAlert();



  const handleTitleChange = () => {
    onTitleChange(editedTitle)
    setIsEditing(false)
  }

    function Draggable() {
      const {attributes, listeners, setNodeRef} = useDraggable({
        id: 'unique-id',
      });
      return (
        <div ref={setNodeRef}>
          {/* Some other content that does not activate dragging */}
          <button {...listeners} {...attributes}><DragHandle /></button>
        </div>
      );
    }

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (cardRef.current && !isFullScreen && !isMinimized) {
        const cardRect = cardRef.current.getBoundingClientRect();
        const startX = e.clientX - position.x;
        const startY = e.clientY - position.y;

        const onMouseMove = (e: MouseEvent) => {
          let newX = e.clientX - startX;
          let newY = e.clientY - startY;

          // Boundary checks
          newX = Math.max(
            0,
            Math.min(newX, viewportSize.width - cardRect.width)
          );
          newY = Math.max(
            0,
            Math.min(newY, viewportSize.height - cardRect.height)
          );

          const newPosition = { x: newX, y: newY };
          setPosition(newPosition);
          setLastPosition(newPosition);
          onPositionChange?.(newPosition);
        };

        const onMouseUp = () => {
          document.removeEventListener("mousemove", onMouseMove);
          document.removeEventListener("mouseup", onMouseUp);
          setIsDragging(false);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
        setIsDragging(true);
      }
    },
    [position, isFullScreen, isMinimized, viewportSize, onPositionChange]
  );

  const startResize = useCallback(
    (e: React.MouseEvent, handle: ResizeHandle) => {
      if (!isFullScreen && !isMinimized && cardRef.current) {
        e.stopPropagation(); // Prevent dragging when resizing
        const startX = e.clientX;
        const startY = e.clientY;
        const rect = cardRef.current.getBoundingClientRect();
        const startWidth = rect.width;
        const startHeight = rect.height;
        const startPosition = { ...position };

        const onMouseMove = (e: MouseEvent) => {
          const deltaX = e.clientX - startX;
          const deltaY = e.clientY - startY;
          let newWidth = startWidth;
          let newHeight = startHeight;
          let newX = startPosition.x;
          let newY = startPosition.y;

          // Handle resizing based on the edge being dragged
          switch (handle) {
            case "e":
              newWidth = Math.max(200, startWidth + deltaX);
              break;
            case "w":
              newWidth = Math.max(200, startWidth - deltaX);
              newX = startPosition.x + startWidth - newWidth;
              break;
            case "s":
              newHeight = Math.max(100, startHeight + deltaY);
              break;
            case "se":
              newWidth = Math.max(200, startWidth + deltaX);
              newHeight = Math.max(100, startHeight + deltaY);
              break;
            case "sw":
              newWidth = Math.max(200, startWidth - deltaX);
              newHeight = Math.max(100, startHeight + deltaY);
              newX = startPosition.x + startWidth - newWidth;
              break;
          }

          // Boundary checks
          if (newX < 0) {
            newWidth += newX;
            newX = 0;
          }
          if (newY < 0) {
            newHeight += newY;
            newY = 0;
          }
          if (newX + newWidth > viewportSize.width) {
            newWidth = viewportSize.width - newX;
          }
          if (newY + newHeight > viewportSize.height) {
            newHeight = viewportSize.height - newY;
          }

          setCustomSize({ width: newWidth, height: newHeight });
          setPosition({ x: newX, y: newY });
          onPositionChange?.({ x: newX, y: newY });
        };

        const onMouseUp = () => {
          document.removeEventListener("mousemove", onMouseMove);
          document.removeEventListener("mouseup", onMouseUp);
          setIsResizing(null);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
        setIsResizing(handle);
      }
    },
    [
      isFullScreen,
      isMinimized,
      onPositionChange,
      position,
      viewportSize.width,
      viewportSize.height,
    ]
  );

  const toggleFullScreen = useCallback(() => {
    if (isMinimized) {
      setIsMinimized(false);
      onMinimizeChange?.(false);
    } else {
      if (!isFullScreen) {
        setLastPosition(position);
      } else {
        setPosition(lastPosition);
        onPositionChange?.(lastPosition);
      }
      setIsFullScreen(!isFullScreen);
      onFullScreenChange?.(!isFullScreen);
    }
  }, [
    isFullScreen,
    isMinimized,
    lastPosition,
    position,
    onFullScreenChange,
    onMinimizeChange,
    onPositionChange,
  ]);

  const toggleMinimize = useCallback(() => {
    if (isFullScreen) {
      setIsFullScreen(false);
      setPosition(lastPosition);
      onPositionChange?.(lastPosition);
      onFullScreenChange?.(false);
    }
    setIsMinimized(!isMinimized);
    onMinimizeChange?.(!isMinimized);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isFullScreen,
    lastPosition,
    onFullScreenChange,
    onMinimizeChange,
    onPositionChange,
  ]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullScreen) {
        toggleFullScreen();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isFullScreen, toggleFullScreen]);

  useEffect(() => {
    const updateViewportSize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateViewportSize();
    window.addEventListener("resize", updateViewportSize);
    return () => window.removeEventListener("resize", updateViewportSize);
  }, []);

  const renderHeader = () => {
    if (headerContent) {
      return headerContent;
    }

    return (
      <CardHeader className="flex flex-row items-center justify-between space-x-2 p-0 px-6">
        {title && (
          <CardTitle className="translate-y-1 truncate text-base">
            {title}
          </CardTitle>
        )}
        <div className="flex space-x-2">
          {minimizeButton && (
            <div onClick={toggleMinimize}>{minimizeButton}</div>
          )}
          {maximizeButton && (
            <div onClick={toggleFullScreen}>{maximizeButton}</div>
          )}
        </div>
      </CardHeader>
    );
  };

  const resizeHandles = [
    {
      handle: "s",
      className: "absolute bottom-0 left-0 right-0 h-1 cursor-s-resize",
    },
    {
      handle: "e",
      className: "absolute top-0 right-0 bottom-0 w-1 cursor-e-resize",
    },
    {
      handle: "w",
      className: "absolute top-0 left-0 bottom-0 w-1 cursor-w-resize",
    },
    {
      handle: "se",
      className: "absolute bottom-0 right-0 h-2 w-2 cursor-se-resize",
    },
    {
      handle: "sw",
      className: "absolute bottom-0 left-0 h-2 w-2 cursor-sw-resize",
    },
  ];

  return (
    <div>
      <AnimatePresence>
            
          <motion.div
            // initial={{ scale: 1, y: "0px", opacity: 0 }}
            // whileHover={{
            //   scale: 1,
            //   y: "-50px",
            //   opacity: 0,
            //   transition: { duration: 1 },
            // }}
            // animate={{ scale: 0.7, y: 0, opacity: 1, transition:{duration: .5}}}
            // // animate={{ scale: 1 }}
            // exit={{ scale: 0.7 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
             className="mx-auto z-100 absolute ml-[80%] flex items-center  justify-center w-content h-8 space-x-2 bg-opacity-75 rounded-md bg-black/20 group-hover:bg-black/70 group-hover:opacity-100 opacity-0 group-hover:translate-y-[-50px] translate-y-[20px] backdrop-blur-lg group-hover:backdrop-blur-xl hover:cursor-pointer transform-all delay-[200ms] duration-[1000ms] ease-in-out"
          > 
            <DynamicWindowSettings />
          </motion.div>
          </AnimatePresence>
      <div
        ref={cardRef}
        style={{
          position: "fixed",
          left: isFullScreen ? 0 : `${position.x}px`,
          top: isFullScreen ? 0 : `${position.y}px`,
          width: isFullScreen
            ? fullScreenWidth
            : customSize.width
            ? `${customSize.width}px`
            : "auto",
          height: isFullScreen
            ? fullScreenHeight
            : customSize.height
            ? `${customSize.height}px`
            : height,
          padding: "10px",
          touchAction: "none",
          display: isMinimized ? "none" : "block",
        }}
      >
        <Card
          className={cn(
            "z-50 select-none transition-shadow",
            (isDragging || isResizing) && !isFullScreen && "shadow-lg",
            isFullScreen ? "h-full w-full" : width,
            className
          )}
        >
          <div onPointerDown={onMouseDown} className="cursor-move">
            {renderHeader()}
          </div>
          <CardContent className="relative mt-2">
            {children}




 <div className="h-full z-99 p-2 bg-black/60 border-2 border-zinc-800 rounded shadow-md">
      <div className="w-full inline-flex">
        <div id="drag-handle" className="drag-handle align-middle ml-0 left-0 text-zinc-500">
          {/* <button>
        <DragHandle />
    </button> */}
          <Draggable />
        </div>
        <div className="absolute top-2 left-[35px] inline-flex">
          <FloatingInput
            id="floating-customize"
            className="ml-0 bg-transparent flex shadow-sm rounded-none copy-text min-h-[28px] max-h-[28px] min-w-full h-[28px] w-[150px] border-1 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0" />
          <FloatingLabel
            htmlFor="floating-customize"
            className="bg-transparent inline-flex field-sizing-content"
            placeholder={initialTitle}
            value={initialTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleTitleChange}
            onKeyPress={(e) => e.key === "Enter" && handleTitleChange()}
            autoFocus
          >
            Title
          </FloatingLabel>
        </div>
        <div className="absolute top-1 right-1 inline-flex">
          {/* <Button variant="destructive" size="sm" onClick={() => setIsEditing(true)} className="text-zinc-500 hover:text-emerald-500">
        <EditTitle />
    </Button> */}
          <Button variant="destructive" size="sm" onClick={onRemove} className="text-zinc-500 hover:text-rose-500">
            <CloseIcon />
          </Button>
        </div>
      </div>
      <div className="flex justify-between items-center mb-2">

        {isEditing ? (
          <TitleInput
            className="bg-zinc-950/60"
            placeholder={initialTitle}
            value={initialTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleTitleChange}
            onKeyPress={(e) => e.key === "Enter" && handleTitleChange()}
            autoFocus />
        ) : (
          <h3 className="text-lg text-zinc-800 font-semibold cursor-pointer focus:text-rose-500" onClick={() => setIsEditing(true)}>
            {title}
          </h3>
        )}

      </div>

      <div className="absolute inline-flex bottom-1 left-2 bottomLeft text-[8px] text-rose-500 gap-8  w-content align-middle">
        {/* <CopyComponentId componentId={`Component ID: ` + id + ``}/> */}
        {/* <CopyInput componentId={`Component ID: ` + id + ``}/> */}
        <span className="">{id}</span><span className="mb-3"> <CopyButton text={id} className="text-zinc-500 hover:text-rose-500"/></span>
      </div>
      <div className="absolute bottom-0 right-0 bottomRight text-zinc-500">
        <DragCorner />
      </div>
    </div>




            {!isFullScreen &&
              !isMinimized &&
              resizeHandles.map(({ handle, className }) => (
                <div
                  key={handle}
                  className={cn("bg-transparent hover:bg-gray-200", className)}
                  onPointerDown={(e) => startResize(e, handle as ResizeHandle)}
                />
              ))}
          </CardContent>
        </Card>
      </div>

      {isMinimized && (
        <div className="fixed bottom-4 right-4 z-50">
          {restoreButton && (
            <div onClick={() => setIsMinimized(false)}>{restoreButton}</div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResizableWindow;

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