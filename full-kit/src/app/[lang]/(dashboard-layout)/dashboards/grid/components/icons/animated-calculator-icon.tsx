import SegoeIcon from "@/app/dashboard/components/win11/components/segoe-ui-icon";
import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { DndContext, useDraggable, useDroppable, DragOverlay, closestCenter , useSensor, useSensors, useDndMonitor, PointerSensor, MouseSensor, TouchSensor, MeasuringStrategy } from "@dnd-kit/core"
import DraggableCalculator from '@/components/codepen/calculator/page';

export const AnimatedCalculatorIcon = (value: any) => {
const [isDragging, setIsDragging] = React.useState(false);
const [isHovered, setIsHovered] = React.useState(false);
const [isOpen , setIsOpen] = React.useState(false);
const handleDragStart = () => {
    setIsDragging(true);
};
const handleDragEnd = () => {
    setIsDragging(false);
};
const handleMouseEnter = () => {
    setIsHovered(true);
};
const handleMouseLeave = () => {
    setIsHovered(false);
};
const handleClick = () => {
    setIsOpen(!isOpen);
};
React.useEffect(() => {
    if (isDragging) {
        document.body.style.cursor = "grabbing";
    } else {
        document.body.style.cursor = "auto";
    }
}, [isDragging]);
    
    return (
        <div className="flex items-center justify-center w-10 h-10">
            <motion.div>
                {/* // onDragStart={handleDragStart}
                // onDragEnd={handleDragEnd}
                // onMouseEnter={handleMouseEnter}
                // onMouseLeave={handleMouseLeave}
                // className={cn(
                    "flex items-center justify-center w-10 h-10",
                    isDragging ? "cursor-grabbing" : "cursor-pointer"
                )} */}
            {/* > */}
            
            {isOpen === true
            ? 
             <DraggableCalculator />
            : 
            <SegoeIcon
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
                icon="Calculator"
                className={cn("text-[24px] transition-transform duration-300", isHovered ? "text-blue-500" : "text-gray-500")}
            />}
               
                
            </motion.div>
            {/* <SegoeIcon
                icon="Calculator"
                role="button"
                className="ml-1.5 flex size-6 items-center justify-center rounded-md p-2 text-xs text-foreground hover:bg-foreground/5"
                onClick={handleClick}
            />
            <SegoeIcon icon="Calculator" className="text-[24px] text-gray-500" /> */}
        </div>
    );
}