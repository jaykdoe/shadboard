"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import {
  motion,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import DynamicIcon from "@/components/ui/dynamic-icons/dynamicIcon.jsx";
// import { AnimatedTooltip } from "@/components/ui/animated-tooltip-alt";
import { ArrowRight, Combine, PackagePlus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import ShiningIcon from "./shining-icon";
// import { LockToggle } from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/DraggableWidget"; 
import TransparencySettings from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/transparency/trans-popover";
import BorderSettings from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/border/border-popover";
import RadiusSettings from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/radius/radius-popover";
import PatternSelect from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/pattern/pattern-popover";
import PatternSettings from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/pattern/pattern-size-popover";
import ColorSelector from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/color/color-popover";
import WidgetSelect from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/widgets/widget-popover";
// import { Tooltip, Tooltip.Content, Tooltip.Provider, Tooltip.Trigger } from "@/components/ui/tooltip";
import * as Tooltip from '@radix-ui/react-tooltip';
import AnimatedGradientText from "@/components/animata/text/animated-gradient-text";
import { QuickActionsPopover } from "@/components/cult/popover/contextMenuPopover";
import Widgets from "@/app/app/components/widgets/dndKit/snapToGrid/components/Draggable/settings/widgets/widgets";
import { Lock, LockOpen } from "lucide-react";
interface props {
  lockState: boolean;
  backgroundPattern: any;
  backgroundSize: any;
  backgroundBlendMode: any;
  radius: any;
  color: any;
  transparency: any;
  border: any;
  borderColor: any;
  borderStyle: any;
  widget: any;
  widgetPath: any;
  widgetLabel: any;
  widgetColor: any;
  widgetTransparency: any;
}
interface LockToggleProps {
  lockState: boolean;
}
export const LockToggle: React.FC<LockToggleProps> = ({ lockState }) => {
  const [isLocked, setIsLocked] = useState(true);

  const handleToggle = () => {
    setIsLocked(!isLocked);
    lockState = !isLocked;
  };

  return (
    <div onClick={handleToggle} style={{ cursor: "pointer" }}>
      {isLocked ? (
        <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-transparent rounded-md text-rose-400 hover:text-rose-500">
          <Lock width={20} height={20} />
        </div>
      ) : (
        <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-transprent rounded-md text-emerald-500 hover:text-emerald-700">
          <LockOpen width={20} height={20} />
        </div>
      )}
    </div>
  );
};
  const ShiningSettings: React.FC<props> = ({
    lockState,
    backgroundPattern,
    backgroundSize,
    backgroundBlendMode,
    radius,
    color,
    transparency,
    border,
    borderColor,
    borderStyle,
    widget,
    widgetPath,
    widgetLabel,
    widgetColor,
    widgetTransparency,
  }) => {
    const [lock, setLock] = useState<boolean>(false);
    const [selectedPattern, setSelectedPattern] = useState(backgroundPattern);
    const [selectedBackgroundSize, setSelectedBackgroundSize] = useState(100);
    const [selectedBackgroundBlendMode, setSelectedBackgroundBlendMode] =
      useState("normal");
    const [selectedSliderValue, setSelectedSliderValue] = useState("1");
    const [selectedColor, setSelectedColor] = useState("hsla(0, 0%, 0%, .4)");
    const [selectedTransparency, setSelectedTransparency] = useState(1);
    const [selectedBorder, setSelectedBorder] = useState(0);
    const [selectedBorderColor, setSelectedBorderColor] = useState(
      "hsla(0, 0%, 0%, .4)"
    );
    const [selectedBorderStyle, setSelectedBorderStyle] = useState("solid");
    const [selectedRadius, setSelectedRadius] = useState(0);
    const bgPattern = selectedPattern; // Use the selected pattern from state
    const [isOpen, setIsOpen] = useState(false);
    const [selectedWidgetLabel, setSelectedWidgetLabel] = useState<string | null>(null);
    const [selectedWidgetPath, setSelectedWidgetPath] = useState<string | null>(null);
    const [WidgetComponent, setWidgetComponent] = useState<React.ComponentType | null>(null);
    const handleWidgetSelect = (label: any, value: any) => {
      setSelectedWidgetLabel(label);
      setSelectedWidgetPath(value); // Save widget path for dynamic import
    };

    const handleOpenChange = (open: boolean) => {
      setIsOpen(open);
    };

    const [isDragging, setIsDragging] = useState(false);
    const [listVisibility, setListVisibility] = useState(true);

    const handleDragStart = () => {
      setIsDragging(true);
    };

    const handleDragEnd = () => {
      setIsDragging(false);
    };

    const handleMouseEnter = () => {
      setListVisibility(true);
    };

    const handleMouseLeave = () => {
      setListVisibility(false);
    };



  useEffect(() => {
    if (selectedPattern) {
     backgroundPattern = selectedPattern;
     console.log("pattern: ",backgroundPattern);
    }
    if (selectedBackgroundSize) {
      backgroundSize = selectedBackgroundSize;
      console.log("backgroundSize: ",backgroundSize);
    }
    if (selectedBackgroundBlendMode) {
      backgroundBlendMode = selectedBackgroundBlendMode;
      console.log("backgroundBlendMode: ",backgroundBlendMode);
    }
    if (selectedSliderValue) {
      radius = selectedSliderValue;
      console.log("radius: ",radius);
    }
    if (selectedColor) {
      color = selectedColor;
      console.log("color: ",color);
    }
    if (selectedTransparency) {
      transparency = selectedTransparency;
      console.log("transparency: ",transparency);
    }
    if (selectedBorder) {
      border = selectedBorder;
      console.log("border: ",border);
    }
    if (selectedBorderColor) {
      borderColor = selectedBorderColor;
      console.log("borderColor: ",borderColor);
    }
    if (selectedBorderStyle) {
      borderStyle = selectedBorderStyle;
      console.log("borderStyle: ",borderStyle);
    }
    if (selectedWidgetLabel) {
      widget = selectedWidgetLabel;
      console.log("widget: ",widget);
    }
    if (selectedWidgetPath) {
      widgetPath = selectedWidgetPath;
      console.log("widgetPath: ",widgetPath);
    }
    if (selectedWidgetLabel) {
      widgetLabel = selectedWidgetLabel;
      console.log("widgetLabel: ",widgetLabel);
    }
    if (selectedWidgetLabel) {
      widgetColor = selectedWidgetLabel;
      console.log("widgetColor: ",widgetColor);
    }
    if (selectedWidgetLabel) {
      widgetTransparency = selectedWidgetLabel;
      console.log("widgetTransparency: ",widgetTransparency);
    }
  }, [selectedPattern]);

     // Dynamically load widget when path is selected
  useEffect(() => {
    if (selectedWidgetPath) {
      const loadWidget = async () => {
        try {
          const selectedModule = await import(`../../ui/widgets/${selectedWidgetPath}.jsx`);
          setWidgetComponent(() => selectedModule.default);
        } catch (error) {
          console.error('Failed to load widget:', error);
        }
      };
      loadWidget();
    }
  }, [selectedWidgetPath]);

    const words = `Add a widget...`
    return (
      <motion.div
        initial={{ scale: 0.7 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.7 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        className="flex items-center justify-center w-full h-8 space-x-3 bg-opacity-75 rounded-md bg-black/20 group-hover:bg-black/70 backdrop-blur-lg group-hover:backdrop-blur-xl hover:cursor-pointer"
      >
        <div className="group cursor-pointer rounded-md border-1 border-violet-800 border-opacity-0 bg-transparent p-1 transition-all delay-[2000ms] duration-500 hover:border-opacity-100">
          <div className="relative flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-black/0 px-0 py-1 font-bold text-white">
            {/* <DynamicIcon iconFamily={`"` + iconFamily + `"`} icon={`"` + icon + `"`} */}
            {/* <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl hover:cursor-pointer">
            <QuickActionsPopover />
            </div> */}
            <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl hover:cursor-pointer">
              <LockToggle lockState={lock} />
            </div>
            <Tooltip.Provider>
              <Tooltip.Root defaultOpen={false}>
                <Tooltip.Trigger asChild>
                  <div
                    id="widgetSelect"
                    className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-2 border-transparent hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_infinite]"
                  >
                    <WidgetSelect onWidgetSelect={handleWidgetSelect} />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                      Add a widget
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <PatternSelect onPatternSelect={setSelectedPattern} />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    {/* <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                    <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl"> */}
                      {/* <p>Select a background pattern</p> */}
                    {/* </span> */}
                    {/* <AnimatedGradientText className="h-9 w-68 justify-center mt-[-4%] ml-[-16px] text-transparent inline-flex cursor-pointer items-center rounded-lg border-2 hover:border-sky-500 border-sky-300 bg-muted px-3 py-1 md:border-3 md:px-4 md:py-2 md:text-xs font-bold from-blue-300 via-blue-600 to-purple-600 animate-[rainbow_5s_ease_infinite]"> */}
                      <React.Fragment key=".0">
                        <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                        {' '}
                        {/* <React.ForwardRef
                          className="mx-2 h-4"
                          orientation="vertical"
                        /> */}
                        {' '}
                        <span>
                        Select a background pattern
                        </span>
                        <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                        {' '}
                      </React.Fragment>
                    {/* </AnimatedGradientText> */}
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <PatternSettings
                      onBlendSelect={setSelectedBackgroundBlendMode}
                      onSliderSelect={setSelectedSliderValue}
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                      Background pattern settings
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <ColorSelector
                      onColorSelect={setSelectedColor}
                      title="Background Color"
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                      Select a background color
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <TransparencySettings
                      onTransparencySelect={setSelectedTransparency}
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                     Transparency settings
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <BorderSettings
                      newValue={selectedBorder}
                      onBorderSelect={setSelectedBorder}
                      onBorderStyleSelect={setSelectedBorderStyle}
                      newStyleValue={selectedBorderStyle}
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                      Border settings
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <ColorSelector
                      onColorSelect={setSelectedBorderColor}
                      title="Border Color"
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                      Select a border color
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <RadiusSettings
                      newValue={selectedRadius}
                      onRadiusSelect={setSelectedRadius}
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                <Tooltip.Content
                    side="left"
                    align="center"
                    className="inline-flex h-content w-content cursor-pointer text-sm align-middle items-middle justify-center rounded-lg border-2 border-black bg-gradient-to-tr from-black via-black/80 to-black opacity-90 backdrop-blur-md px-3 py-1 md:px-4 md:py-2 text-gray-300 drop-shadow-lg transition-all delay-[2000ms] duration-[500ms] animate-[slideUpAndFade_500ms_cubic-bezier(0.16, 1, 0.3, 1)]"
                  >
                    <React.Fragment key=".0">
                      <PackagePlus className="h-4 w-4 mx-2 text-rose-500" />
                      {' '}
                      {' '}
                      <span>
                      Border radius settings
                      </span>
                      <ArrowRight className="ml-2 h-4 w-4 text-rose-500" />
                      {' '}
                    </React.Fragment>
                    <Tooltip.Arrow className="fill-black/80" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 bg-opacity-75 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl focus:text-rose-500 hover:text-rose-500 hover:cursor-pointer hover:animate-[wiggle_1s_ease-in-out_infinite]">
                    <DynamicIcon
                      iconFamily="gr"
                      icon="GrSpectrum"
                      className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    className="data-[state=delayed-open]:data-[side=top]:animate-slideDownAndFade data-[state=delayed-open]:data-[side=right]:animate-slideLeftAndFade data-[state=delayed-open]:data-[side=left]:animate-slideRightAndFade data-[state=delayed-open]:data-[side=bottom]:animate-slideUpAndFade text-violet11 select-none rounded-[4px] bg-white px-[15px] py-[10px] text-[15px] leading-none shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] will-change-[transform,opacity]"
                    sideOffset={5}
                  >
                    <p>Border Radius Settings</p>
                    <Tooltip.Arrow className="fill-black" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center justify-center w-5 h-5 space-x-3 rounded-md bg-transparent hover:bg-black/30 group-hover:bg-transparent border-0 hover:border-2 hover:border-black hover:backdrop-blur-xl hover:cursor-pointer">
                    <DynamicIcon
                      iconFamily="gr"
                      icon="GrBraille"
                      className="w-5 h-5 m-1 text-center text-white align-middle cursor-pointer focus:text-rose-500 hover:text-rose-500 transition-all"
                    />
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    className="data-[state=delayed-open]:data-[side=top]:animate-slideDownAndFade data-[state=delayed-open]:data-[side=right]:animate-slideLeftAndFade data-[state=delayed-open]:data-[side=left]:animate-slideRightAndFade data-[state=delayed-open]:data-[side=bottom]:animate-slideUpAndFade text-violet11 select-none rounded-[4px] bg-white px-[15px] py-[10px] text-[15px] leading-none shadow-[hsl(206_22%_7%_/_35%)_0px_10px_38px_-10px,_hsl(206_22%_7%_/_20%)_0px_10px_20px_-15px] will-change-[transform,opacity]"
                    sideOffset={5}
                  >
                    <p>More settings!</p>
                    <Tooltip.Arrow className="fill-black" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </Tooltip.Provider>
            <div className="flex flex-row items-center justify-center mb-10 w-full"></div>
            {/* <span>{`"` + iconFamily + `"`}, {`"` + icon + `"`}</span> */}
            {/* <div
          className={cn(
            "absolute -left-16 top-0 h-full w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all delay-[2000ms] duration-1000 group-hover:left-[calc(100%+1rem)] hover:left-[calc(100%+1rem)]",
          )}
        /> */}
            <div
              className={cn(
                "absolute -left-48 -top-4 h-[200%] w-12 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-[2000ms] ease-in-out delay-700 group-hover:left-[calc(100%+1rem)]"
              )}
            />
            <div
              className={cn(
                "absolute -left-48 -top-4 h-[200%] w-4 rotate-[30deg] scale-y-150 bg-white/30 transition-all duration-[2000ms] ease-in-out delay-1000 group-hover:left-[calc(100%+1rem)]"
              )}
            />
          </div>
        </div>
      </motion.div>
    );
  };
  export default ShiningSettings;
  function setSelectedWidgetLabel(label: any) {
    throw new Error("Function not implemented.");
  }

  function setSelectedWidgetPath(value: any) {
    throw new Error("Function not implemented.");
  }

