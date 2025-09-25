"use client"

import React, { useState, useMemo, useEffect, JSX, SVGProps, useRef } from "react"

import { Image as ImageIcon, Paintbrush, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MultiSelect } from "@/components/ui/multi-select"
import { Grid, AutoSizer } from "react-virtualized"
import { motion, AnimatePresence, useDragControls  } from "framer-motion";
import { IconLoader } from '@/components/dynamic/dynamic-icon-loader';
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
import ShiningIcon from "@/components/shiny/shiny-icon-alt-mini"
// import FlipCard from "@/components/cards/hoverCard"
// import IconCard from "@/components/cards/iconCard"
// import GlowCard from "@/components/cards/glowCard"
// import ThreeDCard from "@/components/cards/3dCard"
// import ClassyCard from "@/components/cards/classyCard"
// import SpinCard from "@/components/cards/spinCard"
// import WaveCard from "@/components/cards/waveCard"
// import ColorCard from "@/components/cards/colorCard"
// import Skeleton from 'react-loading-skeleton';
import LightGrid from "@/components/cards/lightGridMini";
// import IconPreview from './IconPreview';
import styled from 'styled-components';
// import DisplaySettingsCMDK from "@/components/cmdk/settings";
import { cn } from "@/lib/utils";
import * as Ai from "react-icons/ai"
import * as Bs from "react-icons/bs"
import * as Bi from "react-icons/bi"
import * as Ci from "react-icons/ci"
import * as Cg from "react-icons/cg"
import * as Di from "react-icons/di"
import * as Fi from "react-icons/fi"
import * as Fc from "react-icons/fc"
import * as Fa from "react-icons/fa"
import * as Fa6 from "react-icons/fa6"
import * as Gi from "react-icons/gi"
import * as Go from "react-icons/go"
import * as Gr from "react-icons/gr"
import * as Hi from "react-icons/hi"
import * as Hi2 from "react-icons/hi2"
import * as Im from "react-icons/im"
import * as Lia from "react-icons/lia"
import * as Io from "react-icons/io"
import * as Io5 from "react-icons/io5"
import * as Lu from "react-icons/lu"
import * as Md from "react-icons/md"
import * as Pi from "react-icons/pi"
import * as Rx from "react-icons/rx"
import * as Ri from "react-icons/ri"
import * as Si from "react-icons/si"
import * as Sl from "react-icons/sl"
import * as Tb from "react-icons/tb"
import * as Tfi from "react-icons/tfi"
import * as Ti from "react-icons/ti"
import * as Vsc from "react-icons/vsc"
import * as Wi from "react-icons/wi"
import { IconTags } from "@/utils/iconTags"
import { iconSets } from "@/utils/iconSets"
import AllIcons from "@/utils/AllIcons";
import { Slider } from "@/components/ui/slider";
import { NumericScrubber } from "@/components/input/numberScrubber";
import { Resizable } from "re-resizable";
import {
  MorphingPopover,
  MorphingPopoverContent,
  MorphingPopoverTrigger,
} from '@/components/motion/morphing-popover/morphing-popover';
import { Button } from '@/components/ui/button';



import {
  PopoverBody,
  PopoverButton,
  PopoverCloseButton,
  PopoverContent,
  PopoverFooter,
  PopoverForm,
  PopoverHeader,
  PopoverLabel,
  PopoverRoot,
  PopoverSubmitButton,
  PopoverTextarea,
  PopoverTrigger,
} from "@/components/cult/popover/popover"


// import { countBy, matches } from "lodash"
// import Slider from "@/designer/components/slider";
// import { Slider } from "@/components/motion/slider/slider";
{/* <Slider /> */ }
import { AnimatedNumber } from "@/components/motion/number/animated-number";
type IconSelectorProps = {
  selectedIcon: {
    iconFamily: string,
    icon: string
  }
  onSelectIcon: (icon: string) => void
  className?: string
}

// type IconSelectorProps = {
//   selectedIcon: string
//   onSelectIcon: (icon: string) => void
//   className?: string
// }



function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function MiniIconSelector({ selectedIcon, onSelectIcon, className }: IconSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedIconSets, setSelectedIconSets] = useState<string[]>([])
  const [totalResults, setTotalResults] = useState<number>(0)
  const [windowVisibility, setWindowVisibility] = React.useState("hidden");
  const [count, setCount] = useState(0);
  const [iconSize, setIconSize] = useState(64);
  const [iconColor, setIconColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [fillColor, setFillColor] = useState('#000000');
  const [padding, setPadding] = useState(12);
  const [iconFamily, setIconFamily] = useState('');
  const [iconValue, setIconValue] = useState('');
  const [iconLabel, setIconLabel] = useState('');
  const [iconId, setIconId] = useState('');
  const [userSelectedIcon, setUserSelectedIcon] = useState('');
  const [options, setOptions] = React.useState<boolean>(false);

  const controls = useDragControls();

    function startDrag(event: any) {
      controls.start(event);
    }
  const filteredIcons = useMemo(() => {
    const allIcons = [
      ...Object.entries(AllIcons),
      ...Object.entries(Ai),
      ...Object.entries(Bs),
      ...Object.entries(Bi),
      ...Object.entries(Ci),
      ...Object.entries(Cg),
      ...Object.entries(Di),
      ...Object.entries(Fi),
      ...Object.entries(Fa),
      ...Object.entries(Fa6),
      ...Object.entries(Fc),
      ...Object.entries(Gi),
      ...Object.entries(Go),
      ...Object.entries(Gr),
      ...Object.entries(Hi),
      ...Object.entries(Hi2),
      ...Object.entries(Im),
      ...Object.entries(Lia),
      ...Object.entries(Io),
      ...Object.entries(Io5),
      ...Object.entries(Lu),
      ...Object.entries(Md),
      ...Object.entries(Pi),
      ...Object.entries(Rx),
      ...Object.entries(Ri),
      ...Object.entries(Si),
      ...Object.entries(Sl),
      ...Object.entries(Tb),
      ...Object.entries(Tfi),
      ...Object.entries(Ti),
      ...Object.entries(Vsc),
      ...Object.entries(Wi)
    ]


    return allIcons.filter(([name, Icon]) => {
      const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesTags =
        selectedTags.length === 0 || selectedTags.some((tag) => name.toLowerCase().includes(tag.toLowerCase()))
      // const match = name.match(/^[a-z0-9]{2,3}/);
      // const iconSetPrefix = match ? match[0].toLowerCase() : '';
      // const matchesIconSets = selectedIconSets.length === 0 || selectedIconSets.includes(iconSetPrefix);
      // const matchesIconSets = selectedIconSets.length === 0 ||
      // selectedIconSets.includes(match ? match[0].toLowerCase() : '');

      const matchesIconSets =
        selectedIconSets.length === 0 ||
        selectedIconSets.includes(name.substring(0, 2).toLowerCase()) ||
        selectedIconSets.includes(name.substring(0, 3).toLowerCase());
      return matchesSearch && matchesTags && matchesIconSets
    })

  }, [searchTerm, selectedTags, selectedIconSets])

  useRef(() => {
    setTotalResults(filteredIcons.length);
    console.log("filteredIcons changed:", filteredIcons);
  }, [filteredIcons]);

  function handleUserSelectedIcon(icon: string) {
    onSelectIcon(icon);
    console.log("User selected icon (pre):", userSelectedIcon);
    setUserSelectedIcon(icon);
    console.log("selectedIcon:", selectedIcon);
    console.log("icon:", icon);
    console.log("User selected icon (post):", userSelectedIcon);
    localStorage.setItem("userSelectedIcon:", icon)

  }
  const renderIcon = ({ columnIndex, key, rowIndex, style }: any) => {
    const index = rowIndex * 7 + columnIndex
    if (index >= filteredIcons.length) return null

    const [name, Icon] = filteredIcons[index]
    localStorage.setItem("userSelectedIcon", Icon.name);
    return (
      <div
        key={key}
        style={style}
        className={`transition-scale3d duration-500 delay-0 ease-in-out pre-jello-horizontal flex items-center justify-center cursor-pointer ${selectedIcon === Icon.name ? "jello-horizontal-normal bg-primary text-primary-foreground dark:bg-zinc-900" : ""
          }`}
        onClick={() => handleUserSelectedIcon(Icon.name)}
      >

        <LightGrid name={Icon.name} description={Icon.label} icon={<Icon />} />
        {selectedIcon === Icon.name ? <span className="absolute w-[6px] h-[6px] text-emerald-500 z-50"><CheckIcon /></span> : ""}
       
      </div>
    )
  }

  const renderIcons = ({ columnIndex, key, rowIndex, style, isScrolling }: any) => {
    const index = rowIndex * 4 + columnIndex
    if (index >= filteredIcons.length) return null
    const styles = { color: '#000000' }
    const [name, Icon] = filteredIcons[index]
    const boxSize = 64;
    const [isOpen, setIsOpen] = useState(false);
    const IconComponent = () => {

      return (
      
        <div className="relative left-0 top-0 min-w-[64px] max-w-[64px] w-[64px] max-h-[64px] h-[64px] min-h-[64px] flex flex-1 mt-0 rounded-lg bg-black/50 text-7xl">

          <StyledWrapper>
            <LightGrid icon={<Icon />} name={Icon.name} description={Icon.label} />
            <div className="content overflow-ellipsis mb-2">{Icon.label} </div>
          </StyledWrapper>
        </div>
      );
    }
    {console.log(Icon.name, Icon.label)}
    return (
      <div
        key={key}
        style={styles}
        className={`flex items-center w-[64px] h-[64px] justify-center cursor-pointer bg-primary dark:bg-zinc-500 ${selectedIcon}` === `${Icon.name}` ? `bg-primary text-primary-foreground dark:bg-zinc-900` : `bg-primary text-primary-foreground dark:bg-zinc-900`}
        onClick={() => onSelectIcon(name)}
      >
        <IconComponent />

        {selectedIcon.icon === name ? <span className="text-emerald-500 text-2xl"><CheckIcon className="absolute top-0 right-0 text-emerald-500" /></span> : ""}
      </div>
    )
  }
  function IconSelectorPopover() {
    const [isOpen, setIsOpen] = useState(false);
    const handleSubmit = (note: string) => {
      console.log("Submitted note:", note)
    }
  
    return (
      // <PopoverRoot>
      //   <PopoverTrigger>
    //   <MorphingPopover
    //   variants={{
    //     initial: { opacity: 0, filter: 'blur(10px)' },
    //     animate: { opacity: 1, filter: 'blur(0px)' },
    //     exit: { opacity: 0, filter: 'blur(10px)' },
    //   }}
    //   transition={{
    //     duration: 0.25,
    //     ease: 'easeOut',
    //   }}
    //   open={isOpen}
    //   onOpenChange={setIsOpen}
    // >
    //   <MorphingPopoverTrigger asChild>
    <motion.div
      initial={{ scale: 0.7, x: "15%", y: "-25%" }}
      animate={{ scale: 1 }}
      exit={{ scale: 0.7 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      className={`absolute min-w-[20vw] min-h-[20vh] bottom-100 right-0 w-content h-content bg-transparent border-0 border-outset border-black bg-opacity-75 backdrop-blur-xl rounded-lg flex justify-left items-start content-left space-x-3 ${windowVisibility}`}
      drag
      dragListener={true}
      dragControls={controls}
      id="ToggleableWindow"
      onPointerDownCapture={options ? (
        e => e.stopPropagation()
      ) : (
        startDrag
      )}
    >

      <Resizable
        defaultSize={{ width: "content", height: "content" }}
        className={`z-100 absolute min-w-[20vw] min-h-[20vh] w-content h-content max-w-[95vw] max-h-[95vh] overflow-y-hidden no-scollbar overflow-x-hidden bg-black/60 border-2 border-outset border-black bg-opacity-75 backdrop-blur-xl rounded-lg ${windowVisibility}`}
        bounds="window"
      >
      
            <ShiningIcon
              iconFamily="bs"
              icon="BsPlusSquareDotted"
              fill="#ffffff"
              stroke="#000000"
              className="mx-auto rounded-sm"
              onClick={(userSelectedIcon) => {setUserSelectedIcon(userSelectedIcon)}}
            //   field1="field1"
            //   field2="field2"
              strokeWidth={1}
              size={36}
              padding={10}
            />
            {/* // </MorphingPopoverTrigger>
            // <MorphingPopoverContent className='rounded-xl border border-zinc-950/10 bg-white text-zinc-950 dark:bg-black/80 backdrop-blur-md dark:text-zinc-500 p-0 shadow-[0_9px_9px_0px_rgba(0,0,0,0.01),_0_2px_5px_0px_rgba(0,0,0,0.06)] z-[10]'> */}
         {/* </PopoverTrigger>
        <PopoverContent className="w-[500px] h-[500px]"> */}
          {/* <PopoverForm onSubmit={handleSubmit}> */}
            {/* <PopoverLabel>Add Feedback</PopoverLabel> */}
            {/* <PopoverTextarea /> */}
            <div className="">
            <motion.div
                initial={{ width: 0, height: 0 }}
                animate={{ width: 500, height: 500 }}
                exit={{ width: 0, height: 0 }}
                transition={{
                    delay: 0.2,
                    type: "tween",
                    ease: "easeOut",
                    duration: 0.8,
                }}
                className={`space-y-4 w-[1400px] ` + className + ``}>
                <div className="grid grid-cols-6 grid-rows-10 gap-0 max-w-[500px] p-4">
                    <div className="col-span-2 max-h-6 h-6 mb-2">
                    <div>
                        <Input
                        className="w-[95%] dark:text-zinc-300 dark:bg-zinc-900 h-6 px-3"
                        id="iconSearch"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search icons..."
                        />
                    </div>
                    </div>
                    <div className="col-span-2 row-start-2 max-h-6 h-6 mb-2">
                    <div className="w-[95%]">
                        <MultiSelect
                        className="h-6 px-3"
                        id="iconSetFilter"
                        options={iconSets.map((set) => ({
                            label: `${set.name} (${numberWithCommas(set.count)} icons)`,
                            value: set.value,
                            logo: set.logo,
                        }))}
                        selected={selectedIconSets}
                        onChange={setSelectedIconSets}
                        />
                    </div>
                    </div>
                    <div className="col-span-2 row-start-3 max-h-6 h-6 mb-2 z-[52]">
                    <div className="w-[95%]">
                        <MultiSelect
                        className="h-6 px-3"
                        id="tagFilter"
                        options={IconTags.map((tag) => ({ label: `${tag.Tag} (${numberWithCommas(tag.Count)})`, value: tag.Tag, Hex: tag.Hex }))}
                        selected={selectedTags}
                        onChange={setSelectedTags}
                        />
                    </div>
                    </div>
                    
                    <div className="col-span-4 row-span-3 col-start-3 w-[95%] h-content max-h-[300px] bg-primary dark:text-zinc-300 rounded-xl border-4 z-50 mr-0 ml-[5%] -mt-[3%] dark:bg-zinc-900 px-3">
                    <div className="flex flex-row items-center justify-center mt-4">
                    {/* <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Icon Preview:</Label> */}
                    {/* <IconPreview
                    selectedIcon={selectedIcon.icon}
                    iconSize={iconSize}
                    iconColor={iconColor}
                    strokeWidth={strokeWidth}
                    strokeColor={strokeColor}
                    /> */}
                </div>
                    {/* <Slider items={people} /> */}
                    {/* Selected Icon: {selectedIcon.name} */}
                    {/* // ... */}

                    {/* <div className="col-span-3 row-span-3 col-start-4 w-[95%] h-full bg-primary dark:bg-zinc-900 dark:text-zinc-300 rounded-lg border z-50 mr-0 ml-[5%] -mt-[3%]"> */}

                        {/* <div className="grid grid-cols-1 grid-rows-1 gap-2 max-h-12 h-12"> */}
                        {/* <div > */}
                        {/* <div className="inline-flex">
                        <div className="block justify-between">
                            <span className="inline-flex gap-4 w-[600px]">
                            <Label htmlFor="pattern-opacity">Icon Size</Label>
                            <span className="text-sm text-muted-foreground">{iconSize}px</span>
                            </span>
                            <div className="inline-flex w-[600px] gap-4">
                            <span className="w-32 h-12 align-middle">
                            <NumericScrubber
                            id="colScrubber"
                            value={iconSize}
                            // onChange={(value: number) => setColumns(value)}
                            // onChange={(e) => setColumns(Number(e.target.value))}
                            // onChange={(e) => handleColumnsChange(e)}
                            onChange={(e) => setIconSize(parseInt(e.target.value))}
                            min = {1}
                            max = {115}
                            step = {1}
                            className="textarea-primary textarea textarea-bordered textarea-md w-full max-h-8 max-w-[200px] border-0 rounded-md shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[0px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                            scrubSensitivity = {.1}
                            />
                            </span>
                            
                        
                        {/* <Slider
                            id="pattern-opacity"
                            min={12}
                            max={100}
                            step={1}
                            value={iconSize}
                            onValueChange={(value) => setIconSize(iconSize)}
                        /> */}
                        {/* </div>
                        </div>
                        </div>  */}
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
                            {/* <div className="flex flex-row items-center justify-center mt-4">
                            <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Stroke Color:</Label>
                            <input
                                type="color"
                                value={strokeColor}
                                onChange={(e) => setStrokeColor(e.target.value)}
                                className="w-20 h-10"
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
                    </div>
                    <div className="col-span-6 row-start-4 max-h-16 h-16 mb-2">
                    <Label className="text-lg bg-gradient-to-b from-blue-700 via-blue-500 to-blue-700 text-transparent bg-clip-text">{totalResults} icons found...</Label>
                    <AnimatePresence mode="popLayout">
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
                        className="min-h-fit h-[600px] w-fit overflow-x-hidden no-scrollbar overflow-y-scroll rounded-lg border-2 bg-zinc-100 dark:bg-zinc-800 border-zinc-950">


                        {/* <AnimatedNumber /> */}
                        <AutoSizer className="grid grid-flow-col auto-cols-max gap-4 min-w-[450px] sm:min-w-[450px] md:min-w-[450px] lg:min-w-[450px] xl:min-w-[450px] w-[450px] sm:w-[450px] md:w-[450x] lg:w-[450px] xl:-[450px] overflow-x-hidden bg-zinc-100">
                            {({ width, height }) => (
                            <Grid
                                cellRenderer={renderIcon}
                                columnCount={7}
                                columnWidth={64}
                                height={450}
                                rowCount={Math.ceil(filteredIcons.length / 7)}
                                rowHeight={64}
                                width={width}
                                style={{ overflow: "hidden" }}

                            />
                            )}
                        </AutoSizer>
                        </motion.div>
                    </AnimatePresence>
                    </div>
                </div>
                </motion.div>
                </div>
                {/* </MorphingPopoverContent>
                </MorphingPopover> */}
    {/* //        <PopoverFooter>
    //           <PopoverCloseButton />
    //           <PopoverSubmitButton />
    //         </PopoverFooter>
    //      </PopoverForm>
    //   </PopoverContent>
    //  </PopoverRoot> */}
    </Resizable>
    </motion.div>
    )
  }
  return (

    <IconSelectorPopover />

  )
}

const StyledWrapper = styled.div`
  .outer {
    width: 1200px;
    height:800px;
    border-radius: 10px;
    padding: 1px;

    position: relative;
  }

  .dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 2px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 10%;
    top: 10%;
  }
    
   .outer:hover .dot {
      animation: moveDot 6s linear infinite;
  }

    .outer:hover .icon {
        transform: scale(1.5) rotate(3deg);
}
  
  @keyframes moveDot {
    0%,
    100% {
      top: 10%;
      right: 10%;
    }
    25% {
      top: 10%;
      right: calc(100% - 5px);
    }
    50% {
      top: calc(100% - 200px);
      right: calc(100% - 200px);
    }
    75% {
      top: calc(100% - 200px);
      right: 10%;
    }
  }

  .card {
    position: absolute;
    z-index: 1;
    width: 1200px;
    height: 500px;
    border-radius: 9px;
    border: solid 1px #202222;
    background-size: 20px 20px;
    background: radial-gradient(circle 280px at 0% 0%, #444444, #D4D4D8);
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    flex-direction: column;
    color: #fff;
  }
  .ray {
    width: 100px;
    height: 100px;
    border-radius: 100px;
    position: absolute;
    background-color: #c7c7c7;
    opacity: 0.4;
    box-shadow: 0 0 50px #fff;
    filter: blur(10px);
    transform-origin: 10%;
    top: 0%;
    left: 0;
    transform: rotate(40deg);
  }

  .card .text {
    font-weight: bolder;
    font-size: 4rem;
    background: linear-gradient(45deg, #000000 4%, #fff, #000);
    background-clip: text;
    color: transparent;
  }

   .text {
   position: absolute;
    width: 75px;
    height: 75px;
  }
    
    .content {
    position: relative;
    width: 150px;
  }
    
  .line {
    width: 80%;
    height: 1px;
    position: absolute;
    background-color: #2c2c2c30;
  }
  .topl {
    top: 10%;
    background: linear-gradient(90deg, #888888 30%, #1d1f1f 70%);
  }
  .bottoml {
    bottom: 10%;
  }
  .leftl {
    left: 0%;
    width: 1px;
    height: 80%;
    background: linear-gradient(180deg, #747474 30%, #222424 70%);
  }
  .rightl {
    right: 0%;
    width: 1px;
    height: 80%;
  }`;

function CheckIcon(props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) {
  return (
    <svg
    {...props}
    width="24px"
    height="24px"
    viewBox="0 0 24 24"
    fill="#10B98166"
    xmlns="http://www.w3.org/2000/svg"
    >
    <motion.path
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{
        delay: 0.8,
        type: "tween",
        ease: "easeOut",
        duration: 1,
      }}
    d="M22 11.0857V12.0057C21.9988 14.1621 21.3005 16.2604 20.0093 17.9875C18.7182 19.7147 16.9033 20.9782 14.8354 21.5896C12.7674 22.201 10.5573 22.1276 8.53447 21.3803C6.51168 20.633 4.78465 19.2518 3.61096 17.4428C2.43727 15.6338 1.87979 13.4938 2.02168 11.342C2.16356 9.19029 2.99721 7.14205 4.39828 5.5028C5.79935 3.86354 7.69279 2.72111 9.79619 2.24587C11.8996 1.77063 14.1003 1.98806 16.07 2.86572M22 4L12 14.01L9 11.01"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"/>
    </svg>
  );
}
