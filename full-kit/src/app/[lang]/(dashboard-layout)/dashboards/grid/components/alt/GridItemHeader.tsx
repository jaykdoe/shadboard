// GridItemHeader.tsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Minimize2, Settings } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FloatingInput, FloatingLabel, FloatingLabelInput } from "@/components/extension/floating-label-input";
import SimpleLockSwitch from "@/components/auiverse/simple-lock-switch";
import ShiningDiv from '@/components/animata/button/shining-content';
import { Bold, Italic, Underline } from "lucide-react"
 
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";

interface GridItemHeaderProps {
  title: string;
  onRemove: () => void;
  onTitleChange: (newTitle: string) => void;
  onMaximize?: () => void;
  onMinimize?: () => void;
  isVisible: boolean;
  onHoverStateChange?: (isHovered: boolean) => void;
  isEditing?: boolean;
  onEditChange?: (isEditing: boolean) => void;
  editedTitle?: string;
  onEditedTitleChange?: (title: string) => void;
  onTitleSubmit?: () => void;
  onLockToggle?: () => void;
  isLocked?: boolean;
}

const GridItemHeader: React.FC<GridItemHeaderProps> = ({
  title,
  onRemove,
  onTitleChange,
  onMaximize,
  onMinimize,
  isVisible,
  onHoverStateChange,
  // isEditing = false,
  onEditChange = () => {},
  // editedTitle = '',
  onEditedTitleChange = () => {},
  onTitleSubmit = () => {},
  onLockToggle = () => {},
  isLocked = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false)
  const initialTitle = title;
  const [editedTitle, setEditedTitle] = useState(initialTitle)
  // Update parent's hover state
  useEffect(() => {
    onHoverStateChange?.(isHeaderHovered);
  }, [isHeaderHovered, onHoverStateChange]);

    /**
   * Function to handle title changes
   */
    const handleTitleChange = () => {
      onTitleChange(editedTitle)
      setIsEditing(false)
    }

  const handleTitleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onTitleSubmit();
    }
  };

  return (
    <AnimatePresence>
      {(isVisible || isHeaderHovered) && (

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="absolute left-0 z-50 flex items-center justify-center w-full h-8 space-x-3 bg-opacity-75 rounded-md -top-10 bg-black/20 group-hover:bg-black/70 backdrop-blur-lg group-hover:backdrop-blur-xl hover:cursor-pointer"
          onMouseEnter={() => setIsHeaderHovered(true)}
          onMouseLeave={() => setIsHeaderHovered(false)}
        >
          
          <div className="w-full p-2 bg-transparent rounded-t-lg shadow-lg backdrop-blur-sm dark:bg-transparent">
            <div className="flex justify-between w-full w-content">
              {/* Title and Edit Input */}
              {/* Title bar */}
                  <span className="absolute items-start">
                      <div className="flex items-center justify-between p-2 bg-transparent border-b dark:bg-transparent group-hover:bg-gray-200 dark:group-hover:bg-black/60 backdrop-blur-sm dark:border-b-zinc-800 ">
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
                        <div className="absolute top-0 left-[5px] inline-flex">
                          <FloatingInput
                            id="floating-customize"
                            className="ml-0 bg-transparent flex shadow-sm rounded-none copy-text min-h-[28px] max-h-[28px] min-w-full h-[28px] w-[150px] border-1 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0" />
                          <FloatingLabel
                            htmlFor="floating-customize"
                            className="inline-flex bg-transparent field-sizing-content"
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
                      </div>
                  </span>
                  <span className="absolute items-end">
              {/* <div className="flex-1 min-w-0">
                {isEditing ? (
                  <div className="flex items-center">
                    <Input
                      value={editedTitle}
                      onChange={(e) => onEditedTitleChange(e.target.value)}
                      onBlur={onTitleSubmit}
                      onKeyPress={handleTitleKeyPress}
                      autoFocus
                      className="flex-grow mr-2 text-sm h-7"
                    />
                  </div>
                ) : (
                  <h3 
                    className="text-sm font-medium text-white truncate cursor-pointer"
                    onClick={() => onEditChange(true)}
                  >
                    {title}
                  </h3>
                )}
              </div> */}
              
              {/* Action Buttons */}
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-6 h-6 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={onLockToggle}
                >
                  <SimpleLockSwitch checked={isLocked} onChange={onLockToggle} />
                </Button>
                
                {onMinimize && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 text-gray-300 hover:bg-gray-700 hover:text-white"
                    onClick={onMinimize}
                  >
                    <Settings className="h-3.5 w-3.5" />
                  </Button>
                )}
                
                {onMinimize && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 text-gray-300 hover:bg-gray-700 hover:text-white"
                    onClick={onMinimize}
                  >
                    <Minimize2 className="h-3.5 w-3.5" />
                  </Button>
                )}
                
                {onMaximize && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 text-gray-300 hover:bg-gray-700 hover:text-white"
                    onClick={onMaximize}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </Button>
                )}
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-6 h-6 text-gray-300 hover:bg-red-600 hover:text-white"
                  onClick={onRemove}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
              </span>
            </div>
            </div>
          
        </motion.div>

        
      )}
    </AnimatePresence>
  );
};

export default GridItemHeader;