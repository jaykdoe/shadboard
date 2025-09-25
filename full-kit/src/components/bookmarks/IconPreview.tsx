// components/IconPreview.tsx
import React from 'react';
import ShiningIcon from "@/components/shiny/shiny-icon-alt";
import { Resizable } from "re-resizable";
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
import { Slider } from "@/components/ui/slider";
import { NumericScrubber } from "@/components/input/numberScrubber";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence, MotionConfig, LayoutGroup } from "framer-motion";

interface IconPreviewProps {
  selectedIcon: string;
  iconSize: number;
  iconColor: string;
  strokeWidth: number;
  strokeColor: string;
}

const IconPreview: React.FC<IconPreviewProps> = ({
  selectedIcon,
  iconSize=100,
  iconColor="#FFFFFF",
  strokeWidth=6,
  strokeColor="#000000",
}) => {
    const [newIconSize, setNewIconSize] = React.useState(iconSize);
    const [newIconOpacity, setNewIconOpacity] = React.useState(100);
    const [newIconColor, setNewIconColor] = React.useState(iconColor);
    const [newStrokeWidth, setNewStrokeWidth] = React.useState(strokeWidth);
    const [newStrokeColor, setNewStrokeColor] = React.useState(strokeColor);
   const storedUserSelectedIcon = localStorage.getItem('userSelectedIcon:');
   const iconFamily: string = storedUserSelectedIcon 
     ? storedUserSelectedIcon.charAt(0).toLowerCase() + storedUserSelectedIcon.substring(1) 
     : '';

     const trimmedFamily = iconFamily.slice(0, 2);
     console.log("TEST:", `${trimmedFamily}/${storedUserSelectedIcon}`);
     const iconVerticalMargin = ((250 - newIconSize) / 2);
     const iconHorizontalMargin = ((250 - newIconSize) / 2);
  return (
    <div className="relative flex flex-col items-center justify-center h-content">
         {/* <Slider items={people} /> */}
          {/* Selected Icon: {selectedIcon.name} */}
          {/* // ... */}

          {/* <div className="col-span-3 row-span-3 col-start-4 w-[95%] h-full bg-primary dark:bg-zinc-900 dark:text-zinc-300 rounded-lg border z-50 mr-0 ml-[5%] -mt-[3%]"> */}

            {/* <div className="grid grid-cols-1 grid-rows-1 gap-2 max-h-12 h-12"> */}
              {/* <div > */}
     
                {/* <div className="flex flex-row items-center justify-center mt-4">
                  <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Icon Size:</Label>
                  <Input
                    type="number"
                    value={iconSize}
                    onChange={(e) => setIconSize(parseInt(e.target.value))}
                    className="w-20 h-10 px-3"
                  />
                </div> */}
                {/* <div className="flex flex-row items-center justify-center mt-4">
                  <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Icon Color:</Label>
                  <input
                    type="color"
                    value={iconColor}
                    onChange={(e) => setIconColor(e.target.value)}
                    className="w-20 h-10"
                  />
                </div> */}
                {/* <div className="flex flex-row items-center justify-center mt-4">
                  <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Stroke Width:</Label>
                  <Input
                    type="number"
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
                    className="w-20 h-10 px-3"
                  />
                </div> */}
                

              {/* </div> */}
              {/* <div > */}

                {/* <div className="relative flex flex-col items-center justify-center h-full"> */}
                  {/* <div className="block"> */}
                    {/* <Resizable
                      width={iconSize}
                      height={iconSize}
                      minConstraints={[iconSize, iconSize]}
                      maxConstraints={[iconSize, iconSize]}
                      className="flex items-center justify-center"
                    >
                   
                       
                  <ShiningIcon
                    iconFamily={selectedIcon.iconFamily}
                    icon={selectedIcon.icon}
                    size={iconSize}
                    fill={iconColor}
                    strokeWidth={strokeWidth}
                    stroke={strokeColor}
                  />
                 </Resizable>
                    {/* <h2>family:{selectedIcon?.iconFamily} icon: {selectedIcon?.icon}</h2> */}
                  {/* </div> */} 
                {/* </div> */}
              {/* </div> */}
            {/* </div> */}
          {/* </div> */}
          {/* 
// ...
      <DynamicIcon iconFamily={selectedIconvalue} icon={selectedIcon.label} /> */}
          {/* <Slider className="mx-auto" /> */}

            
                
<div className="grid grid-cols-4 grid-rows-3 gap-2 border-0 rounded-lg border-blackw-[100%] h-[60%]">
    <div className="col-start-1 row-start-2 border-0 border-red-500 border-dashed">
    <div className="inline-flex">
        <div className="block justify-between">
        <span className="inline-flex gap-4 w-[600px]">
        <Label htmlFor="pattern-opacity">Icon Size</Label>
        <span className="text-sm text-muted-foreground">{newIconSize}px</span>
        </span>
        <div className="inline-flex w-[600px] gap-4">
        <span className="w-32 h-12 align-middle">
        <NumericScrubber
            id="colScrubber"
            value={newIconSize}
            // onChange={(value: number) => setColumns(value)}
            // onChange={(e) => setColumns(Number(e.target.value))}
            // onChange={(e) => handleColumnsChange(e)}
            onChange={(value) => setNewIconSize(value)}
            min = {32}
            max = {250}
            step = {1}
            className="textarea-primary textarea textarea-bordered textarea-md w-full max-h-8 max-w-[200px] border-0 rounded-md shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[0px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            scrubSensitivity = {.1}
        />
        </span>
        
        

        </div>
        </div>
    </div> 
    </div>
    <div className="col-start-2 row-start-2 mt-[42px] border-0 border-red-500 border-dashed">
    <Slider
        id="icon-size"
        min={32}
        max={250}
        step={1}
        value={[newIconSize]}
        onValueChange={(value) => setNewIconSize(value[0])}
    />
    </div>
    <div className="col-start-1 row-start-3 border-0 border-red-500 border-dashed">
    <div className="inline-flex">
        <div className="block justify-between">
        <span className="inline-flex gap-4 w-[600px]">
        <Label htmlFor="stroke-width">Stroke Width</Label>
        <span className="text-sm text-muted-foreground">{newStrokeWidth}px</span>
        </span>
        <div className="inline-flex w-[600px] gap-4">
        <span className="w-32 h-12 align-middle">
        <NumericScrubber
            id="colScrubber"
            value={newStrokeWidth}
            // onChange={(value: number) => setColumns(value)}
            // onChange={(e) => setColumns(Number(e.target.value))}
            // onChange={(e) => handleColumnsChange(e)}
            onChange={(value) => setNewStrokeWidth(value)}
            min = {0}
            max = {100}
            step = {.1}
            className="textarea-primary textarea textarea-bordered textarea-md w-full max-h-8 max-w-[200px] border-0 rounded-md shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[0px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
            scrubSensitivity = {.1}
        />
        </span>
        </div>
        </div>
    </div>  
    </div>
    <div className="col-start-2 row-start-3 mt-12 border-0 border-red-500 border-dashed">
    <Slider
        id="pattern-opacity"
        min={0}
        max={100}
        step={.1}
        value={[newStrokeWidth]}
        onValueChange={(value) => setNewStrokeWidth(value[0])}
    />
    </div>
    <div className="col-start-1 row-start-1 border-0 border-red-500 border-dashed">
    <div className="block flex-row items-center justify-center mt-4">
        <Label htmlFor="strokeColor" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Stroke Color:</Label>
        <input
        id="strokeColor"
        title="Stroke Color"
        type="color"
        value={newStrokeColor}
        onChange={(e) => setNewStrokeColor(e.target.value)}
        className="w-full h-10"
        />
        
    </div>

    </div>
    <div className="col-start-2 row-start-1 border-0 border-red-500 border-dashed">
    <div className="blockflex-row items-center justify-center mt-4">
        <Label htmlFor="iconColor" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Icon Color:</Label>
        <input
        id="iconColor"
        title="Icon Color"
        type="color"
        value={newIconColor}
        onChange={(e) => setNewIconColor(e.target.value)}
        className="w-full h-10"
        />
    
    </div>  
    </div>
    <div className={`col-span-2 row-span-3 col-start-3 row-start-1 w-[250px] h-[250px] ml-12 border-0 border-red-500 border-dashed`}>
    <AnimatePresence mode="popLayout">
    <MotionConfig transition={{ duration: 1 }}>
    <LayoutGroup>
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
            delay: 1.2,
            type: "tween",
            ease: "easeOut",
            duration: 1,
            }}
            className={`relative block w-[250px] h-[250px] border-0 border-rose-500`}>
        
        {/* <Resizable
          width={newIconSize ? newIconSize : iconSize}
          height={newIconSize ? newIconSize : iconSize}
          minConstraints={[newIconSize ? newIconSize : iconSize, newIconSize ? newIconSize : iconSize]}
          maxConstraints={[newIconSize ? newIconSize : iconSize, newIconSize ? newIconSize : iconSize]}
        > */}
        <div style={{marginLeft: `${iconHorizontalMargin}px`, marginTop: `${iconVerticalMargin}px`}} className={`absolute w-[250px] h-[250px] border-0 border-rose-500`}>
        {/* <div className={`absolute left-[${iconHorizontalMargin}px] top-[${iconVerticalMargin}px] block items-center justify-center overflow-hidden rounded-lg bg-white/30 dark:bg-black/30 hover:bg-black/60 font-bold text-white border-2 border-solid hover:border-rose-500 hover:border-outset border-gray-400 max-h-[250px] max-w-[250px] min-w-[250px] min-h-[250px] w-[250px] h-[250px] hover:absolute hover:left-[${iconHorizontalMargin}px] hover:top-0 left-0 top-0 hover:drop-shadow-lg`}> */}
         <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
            delay: 1.2,
            type: "tween",
            ease: "easeOut",
            duration: 1,
            }}
            className="transition-all mx-auto delay-500 duration-1000 group-open:contrast-more:*:">
          <ShiningIcon
            iconFamily={trimmedFamily}
            icon={storedUserSelectedIcon}
            fill={newIconColor}
            stroke={newStrokeColor}
            className="w-[250px] h-[250px] text-black dark:text-white"
            // onClick?: () => void;
            field1={`${trimmedFamily}/${storedUserSelectedIcon}`}
            // field2?: string;
            strokeWidth={newStrokeWidth}
            // size={newIconSize ? newIconSize : iconSize}
            size={newIconSize}
            padding={newIconSize}
          />
        </motion.div>
        {/* </div> */}
        </div>
        {/* </Resizable> */}
        </motion.div>
        </LayoutGroup>
        </MotionConfig>
        </AnimatePresence>
    </div>
</div>
    
      
    </div>
  );
};

export default IconPreview;