"use client";
import React, { useState, useRef, useEffect, Suspense, useCallback, useMemo } from "react";
import { motion, useDragControls } from "framer-motion";
import { Resizable } from "re-resizable";
import { Button } from "@/components/ui/button";
import { createPortal } from 'react-dom';
import { styled } from "styled-components";

type OpenDraggableWindowProps = {
  children: React.ReactNode;
  // id: string;
  // onMinimize: () => void;
  // onMaximize: () => void;
  // onRestore: () => void;
};

interface MinimizedItem {
  id: string
  title: string
  layout: any
}

const OpenDraggableWindow: React.FC<OpenDraggableWindowProps> = (
  { children, id },
  icon?: string
) => {
  // const OpenDraggableWindow: React.FC = ( children: React.ReactNode) => {
  const [items, setItems] = useState([]);
  const [options, setOptions] = React.useState<boolean>(false);
  const [windowState, setWindowState] = React.useState("closed");
  const [windowVisibility, setWindowVisibility] = React.useState("hidden");
  const [isFullScreen, setIsFullScreen] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const { CSS } = require("framer-motion");
    const isOver = false;
    const layerColor = "#6366f1";
    const layerWidth = 240;
    const transform = { x: 0, y: 0 };
    const transition = { type: "spring", stiffness: 260, damping: 5, duration: 0.8 };

    const fullScreenStyle: React.CSSProperties = {
      display: windowVisibility === 'visible' ? 'flex' : 'none',
      width: "100vw",
      height: "100vh",
      zIndex: 1001,
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: "hidden",
    };

    const style: React.CSSProperties = {
      // zIndex: isDragging ? 100 : 'auto',
      // opacity: isDragging ? 0.8 : 1,
      // outline: isDragging? `2px solid ${layerColor}` : '2px solid #6366f1',
      // boxShadow: isDragging
      //   ? '4px 4px 16px rgba(0,0,0,0.95)'
      //   : isOver
      //   ? `0 0 0 2px ${layerColor}`
      //   : undefined,
      // borderRadius: 8,
      // marginBottom: 0,
      // backdropFilter: isDragging ? 'blur(2px)' : '',

    };

    const toggleFullscreen = () => {
      setIsFullScreen(!isFullScreen);
      console.log("isFullScreen", isFullScreen);
    };

    const toggleDragging = () => {
      setIsDragging(!isDragging);
    };
  const toggleWindowVisibility = () => {
    setWindowVisibility(windowVisibility === "hidden" ? "visible" : "hidden");
    setWindowState(windowState === "closed" ? "text-rose-500" : "closed");
    // setIsOpen(!isOpen);
  };
  const [heightWidget, setHeightWidget] = useState(400);
  const controls = useDragControls();

  function startDrag(event: any) {
    toggleDragging();
    event.stopPropagation();
    controls.start(event);
  }

  function onDragStarts(event: any) {
    // Use the onDragStart event to prevent dragging propagation
    event.stopPropagation();
  }

  const EditButton = ({}) => {
    return (
      <span className="cursor-pointer" onClick={() => setOptions(!options)}>
        {options ? <Lock /> : <Unlock />}
      </span>
    );
  };

  
const StyledWindow = styled.div`
cursor: pointer;
display: ${windowVisibility === 'visible' ? 'flex' : 'none'};
width: ${isFullScreen ? '100vw' : '60vw'};
height: ${isFullScreen ? '100vh' : '60vh'};
zIndex: 1001;
position: fixed;
top: ${isFullScreen ? 0 : '50%'};
left: ${isFullScreen ? 0 : '50%'};
right: ${isFullScreen ? 0 : '50%'};
bottom: ${isFullScreen ? 0 : '50%'};
overflow: hidden;
`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 5,
          duration: 0.8,
        }}
        className="flex items-center mx-auto justify-center w-10 h-10 space-x-3 bg-opacity-75 rounded-md border-0 border-outset border-secondary backdrop-blur-xl bg-transparent hover:bg-zinc-900/50 dark:bg-transparent dark:hover:bg-zinc-700/50"
      >
        <SquarePlusIcon
          className={`cursor-pointer my-auto text-white ${windowState}`}
          onClick={toggleWindowVisibility}
        />
      </motion.div>
      {typeof window !== 'undefined' && createPortal(
        // <StyledWindow>
          
        
      <motion.div
        key="window"
        initial={{ opacity: 0, scale: 0.7, x: 0, y: 0 }}
        animate={{ 
          opacity: windowVisibility === 'visible' ? 1 : 0,
          scale: windowVisibility === 'visible' ? 1 : 0.9,
          width: isFullScreen ? '100vw' : '60vw',
          height: isFullScreen ? '100vh' : '60vh',
          }}
        exit={{ 
          opacity: 0,
          scale: 0.7 
          }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          duration: 0.8,
        }}
        className={`fixed inset-0 z-[9999] flex items-center border-2 border-white justify-center pointer-events-none ${windowVisibility}`}
        // style={useMemo(() => isFullScreen ? fullScreenStyle : style, [isFullScreen])}
        drag
        dragListener={true}
        dragControls={controls}
        id="ToggleableWindow"
        onPointerDownCapture={options ? (e) => e.stopPropagation() : startDrag}
      >
        <Resizable
          // defaultSize={{ width: '100%', height: '100%' }}
          className={`z-[10001] max-h-[100vh] max-w-[100vw]  w-full h-full inset-0 flex items-center justify-center relative bg-black/60 border-2 border-outset border-red-500 bg-opacity-75 backdrop-blur-xl rounded-lg shadow-2xl pointer-events-auto ${windowVisibility}`}
          bounds="parent"
          minWidth={800}
          minHeight={600}
          onResize={(e) => e.stopPropagation()}
                  style={{ width: '100%', height: '100%' }}
          // onResizeStop={(e, direction, ref, d) => {
          //   setHeightWidget(heightWidget + d.height);
          // }}
        >
        <motion.div
          className="innerContainer w-full h-full flex flex-col border-2 border-emerald-500"
          onPointerDownCapture={options ? (e) => e.stopPropagation() : startDrag}
        >
            <div
              id="windowHeader"
              className="draggable-handle top-0 flex justify-between items-center w-full max-h-10 min-h-10 bg-black/80 border-b border-white/10 rounded-t-lg rounded-b-none p-2"
              onPointerDown={startDrag}
              style={{ touchAction: "none" }}
            >
              <div className="flex items-center">
                <Drag className="text-white/70 hover:text-white cursor-move" />
              </div>


              <div className="flex items-center px-5 pt-0 pb-0 space-x-2">
              <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOptions(!options)}
                  aria-label="Toggle theme"
                  className="border-2 border-white/30 w-6 h-6 hover:bg-white/10"
                >
                <div className="flex items-center px-5 pt-2 pb-2 space-x-2">
                  <span
                    className="cursor-pointer"
                    onClick={() => setOptions(!options)}
                  >
                    <EditButton />
                  </span>
                </div>
              </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleWindowVisibility}
                  aria-label="Toggle theme"
                  className="border-2 border-white/30 w-6 h-6 hover:bg-white/10"
                >
                  <span className="relative mx-auto flex items-center scale-125 ">
                    <Minimize
                      onClick={toggleWindowVisibility}
                      className="cursor-pointer fi fi-rr-horizontal-rule"
                    />
                  </span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleFullscreen()}
                  aria-label="Toggle theme"
                  className="border-2 border-white/30 w-6 h-6"
                >
                  <span className="relative mx-auto flex items-center scale-125 ">
                    <Maximize
                      onClick={() => toggleFullscreen()}
                      className="cursor-pointer fi fi-rr-horizontal-rule"
                    />
                  </span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleWindowVisibility}
                  aria-label="Toggle theme"
                  className="border-2 border-white/30 w-6 h-6"
                >
                  <span className="relative mx-auto flex items-center scale-125 ">
                    <Close
                      onClick={toggleWindowVisibility}
                      className="cursor-pointer fi fi-rr-horizontal-rule"
                    />
                  </span>
                </Button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              <div className="p-4 h-full min-w-full">{children}</div>
            </div>
          </motion.div>
        </Resizable>
      </motion.div>,
      // </StyledWindow>,
      document.body
    )}
    </>
  );
};

export default OpenDraggableWindow;


const EditIcon = () => {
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
      className="lucide lucide-pencil"
    >
      <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
      <path d="m15 5 4 4" />
    </svg>
  );
};

const FinishIcon = () => {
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
      className="lucide lucide-check"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
};

const Lock = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="rgba(0, 0, 0, 0.50)"
      stroke="#F43F5E"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-lock"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
};

const Unlock = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="rgba(0, 0, 0, 0.50)"
      stroke="#10B981"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-lock-open"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  );
};

const Minimize = () => {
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
      className="lucide lucide-minus-icon lucide-minus"
    >
      <path d="M5 12h14" />
    </svg>
  );
};

interface MaximizeProps {
  onClick?: () => void;
  className?: string;
}

const Maximize = ({ onClick, className = '' }: MaximizeProps) => {
  return (
    <svg
      onClick={onClick}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`lucide lucide-square-arrow-out-up-right-icon lucide-square-arrow-out-up-right ${className}`}
    >
      <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
      <path d="m21 3-9 9" />
      <path d="M15 3h6v6" />
    </svg>
  );
};

const Close = () => {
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
      className="lucide lucide-x-icon lucide-x"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
};

const Drag = ({ className }: { className?: string }) => {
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
      className={className}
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
  );
};

type SquarePlusIconProps = React.SVGProps<SVGSVGElement> & {
  className?: string;
};

const SquarePlusIcon: React.FC<SquarePlusIconProps> = ({
  className = "",
  ...props
}) => {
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
      className={`lucide lucide-square-plus-icon lucide-square-plus ${className}`}
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </svg>
  );
};

