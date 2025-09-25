// 'use client';

import dynamic from "next/dynamic";
import fetch from 'node-fetch';
import axios from "axios"
import {
  MorphingPopover,
  MorphingPopoverTrigger,
  MorphingPopoverContent,
} from '@/components/motion-primitives/core/morphing-popover';
import { motion } from 'motion/react';
import { useId, useState, useEffect } from 'react';
import { ArrowLeftIcon, MapPin } from 'lucide-react';
import { Cloud, Sun } from "lucide-react"
import useSearchAddressResult from "@/hooks/useSearchAddress";
import { useGeolocation } from "@/components/cuicui/ui/cuicui/hooks/use-geolocation/index"
import LogoBling from "C:/Users/dural/Projects/Github/Homepages/HomepagesV4.1/components/ui/logo-bling-bling/logo";
import { DynamicIcon } from "@/components/ui/dynamic-icons/dynamicIconAlt";
import DraggableCalculator from '@/components/codepen/calculator/page';
import { cn } from "@/lib/utils";
import SegoeIcon from "@/app/dashboard/components/win11/components/segoe-ui-icon";
import Calculator from '../../win11/components/calculator';
import { cal } from '../../../../../components/novel/styles/fonts';

export function MorphingCalculatorPopover() {
  const uniqueId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');
const [isDragging, setIsDragging] = useState(false);
const [isHovered, setIsHovered] = useState(false);


  const closeMenu = () => {
    setNote('');
    setIsOpen(false);
  };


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
useEffect(() => {
    if (isDragging) {
        document.body.style.cursor = "grabbing";
    } else {
        document.body.style.cursor = "auto";
    }
}, [isDragging]);

  return (
    <MorphingPopover
      transition={{
        type: 'spring',
        bounce: 0.05,
        duration: 0.3,
      }}
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <MorphingPopoverTrigger className='flex items-center px-3 bg-transparent border-0 rounded-lg border-zinc-950/10 text-zinc-950 dark:border-zinc-50/10 dark:bg-transparent dark:text-zinc-50 dark:hover:bg-zinc-800'>
        <motion.span layoutId={`popover-label-${uniqueId}`} className='text-sm dark:bg-transparent '>
          <div className="flex items-center space-x-2 text-white">
             <CalculatorIcon
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
                className={cn("text-[24px] transition-transform duration-300", isHovered ? "text-blue-500" : "text-gray-500")}
            />
          </div>
        </motion.span>
      </MorphingPopoverTrigger>
      <MorphingPopoverContent className='absolute text-zinc-400 bottom-20 left-20 rounded-xl border mb-36 border-zinc-950/10 bg-black/60 backdrop-blur-lg p-0 shadow-[0_9px_9px_0px_rgba(0,0,0,0.01),_0_2px_5px_0px_rgba(0,0,0,0.06)] dark:bg-black/60 hover:bg-black/80 dark:hover:bg-black/80 min-w-[50vw]'>
        <div className="relative flex items-center p-4 w-fit bg-neutral-400/15 rounded-xl">
           <DraggableCalculator 
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
           />
        </div>
      </MorphingPopoverContent>
    </MorphingPopover>
  );
}

const CalculatorIcon = () => {
  return (
    <div className="flex items-center space-x-2 text-white">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-calculator-icon lucide-calculator"
      >
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <line x1="8" x2="16" y1="6" y2="6" />
        <line x1="16" x2="16" y1="14" y2="18" />
        <path d="M16 10h.01" />
        <path d="M12 10h.01" />
        <path d="M8 10h.01" />
        <path d="M12 14h.01" />
        <path d="M8 14h.01" />
        <path d="M12 18h.01" />
        <path d="M8 18h.01" />
      </svg>
    </div>
  );
};