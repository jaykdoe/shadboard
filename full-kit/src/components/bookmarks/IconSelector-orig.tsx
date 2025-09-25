// "use client"

import { useState, useMemo, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MultiSelect } from "@/components/ui/multi-select"
import { Grid, AutoSizer } from "react-virtualized"
import { motion, AnimatePresence } from "framer-motion";
import { IconLoader } from '@/components/dynamic/dynamic-icon-loader';
import { DynamicIcon }from "@/components/dynamic/render-dynamic-icon";
import ShiningIcon from "@/components/shiny/shiny-icon"
// import FlipCard from "@/components/cards/hoverCard"
// import IconCard from "@/components/cards/iconCard"
// import GlowCard from "@/components/cards/glowCard"
// import ThreeDCard from "@/components/cards/3dCard"
// import ClassyCard from "@/components/cards/classyCard"
// import SpinCard from "@/components/cards/spinCard"
// import WaveCard from "@/components/cards/waveCard"
// import ColorCard from "@/components/cards/colorCard"
// import Skeleton from 'react-loading-skeleton';
import LightGrid from "@/components/cards/lightGrid";
import styled from 'styled-components';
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
import { IconTags } from "../utils/iconTags"
import { iconSets } from "../utils/iconSets"
import AllIcons from "@/utils/AllIcons";
// import { countBy, matches } from "lodash"
// import Slider from "@/designer/components/slider";
import { Slider } from "@/components/motion/slider/slider";
{/* <Slider /> */}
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

export default function IconSelector({ selectedIcon, onSelectIcon, className }: IconSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedIconSets, setSelectedIconSets] = useState<string[]>([])
  const [totalResults, setTotalResults] = useState<number>(0)
  const [count, setCount] = useState(0);
  const [iconSize, setIconSize] = useState(24);
  const [iconColor, setIconColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [strokeColor, setStrokeColor] = useState('#000000');

  // const iconImports = {
  //   AllIcons: Ai,
  //   ai: Ai,
  //   bs: Bs,
  //   bi: Bi,
  //   ci: Ci, 
  //   cg: Cg,
  //   di: Di,
  //   fi: Fi,
  //   fa: Fa,
  //   fa6: Fa6,
  //   fc: Fc,
  //   gi: Gi,
  //   go: Go,
  //   gr: Gr,
  //   hi: Hi,
  //   hi2: Hi2,
  //   im: Im,
  //   lia: Lia,
  //   io: Io,
  //   io5: Io5,
  //   lu: Lu,
  //   md: Md,
  //   pi: Pi,
  //   rx: Rx,
  //   ri: Ri,
  //   si: Si,
  //   sl: Sl,
  //   tb: Tb,
  //   tfi: Tfi,
  //   ti: Ti,
  //   vsc: Vsc,
  //   wi: Wi
  // };
//   const people = [
//     {
//       id: 1,
//       value: 1,
//       designation: "inches",
//     }
// ]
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

  useEffect(() => {
    setTotalResults(filteredIcons.length);
    console.log("filteredIcons changed:", filteredIcons);
  }, [filteredIcons]);

//   const renderIcon = ({ columnIndex, key, rowIndex, style, isScrolling }: any) => {
//     const index = rowIndex * 4 + columnIndex
//     if (index >= filteredIcons.length) return null
//     const styles = { color: '#000000' }
//     const [name, Icon] = filteredIcons[index]
//     const boxSize = 115;
    
//     const IconComponent = () => {
//       return(
//         //   <ShineBorderMini
//         //   className="text-2xl font-bold text-center capitalize"
//         // >
//         //   <ShinyButton>
//         //   <div className="h-[115px] w-[115px] flex items-center justify-center ">
//           <div className="relative left-0 top-0 min-w-[115px] max-w-[115px] w-[115px] max-h-[115px] h-[115px] min-h-[115px] flex flex-1 mt-0 rounded-lg bg-black/50">
//           {/* <span className="scale-[.5]">
//           <MetallicCard
//           // title="title"
//           // content="content"
//           />
//           </span> */}
//            <StyledWrapper>
//         {/* <div className="outer"> */}
//           {/* <div className="dot" /> */}
//           {/* <div className="card"> */}
//             {/* <div className="ray" />
//             <div className="text"> */}
//                       {/* <ShiningIcon
//                           key={key} // Add a unique key prop
//                           iconFamily={Icon.family}
//                           icon={Icon.value}
//                           fill={"#ffffff"}
//                           strokeWidth={0.5}
//                           stroke={"#F43F5E"}
//                           size={115}
//                           padding={5}
//                           field1={Icon.id}
//                           field2={Icon.label}
//                           className="w-[115px] h-[110px] p-3 text-center text-white align-middle cursor-pointer rounded-lg hover:border-rose-500 focus:text-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both]"
//                           // className="icon absolute left-0 top-0 max-w-[130px] w-[130px] max-h-[115px] h-[115px] p-3 text-center text-white align-middle cursor-pointer rounded-lg border-2 border-black border-outlay hover:border-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both] hover:bg-black active:bg-black active:border-dashed active:border-4 active:border-emerald-500 active:text-emerald-500 focus:border-dashed focus:border-4 focus:border-emerald-500 focus:text-emerald-500"
//                           // className={isSelected ? "max-w-[150px] w-[150px] max-h-[150px] h-[150px] absolute top-0 -left-0 p-3 backdrop-blur-lg text-center text-white align-middle cursor-pointer rounded-lg hover:border-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both] hover:bg-emerald-500 active:bg-black active:border-dashed active:border-4 active:border-emerald-500 active:text-emerald-500 focus:border-dashed focus:border-4 focus:border-emerald-500 focus:text-emerald-500" : "max-w-[150px] w-[150px] max-h-[150px] h-[150px] p-3 text-center text-white align-middle cursor-pointer rounded-lg hover:border-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both] hover:bg-black active:bg-black active:border-dashed active:border-4 active:border-emerald-500 active:text-emerald-500 focus:border-dashed focus:border-4 focus:border-emerald-500 focus:text-emerald-500"}
//                           onClick={() => onSelectIcon(selectedIcon)}
//                       /> */}
//             {/* </div> */}
//             <LightGrid icon={<Icon />} />
//             <div className="content">{Icon.label}</div>
//             {/* <div className="line topl" />
//             <div className="line leftl" />
//             <div className="line bottoml" />
//             <div className="line rightl" /> */}
//           {/* </div> */}
//         {/* </div> */}
//       </StyledWrapper>
                      
                 
           
//               {/* </MetallicCard> */}  
//               </div>
       
  
//       );
//     }

 const renderIcon = ({ columnIndex, key, rowIndex, style }: any) => {
    const index = rowIndex * 7 + columnIndex
    if (index >= filteredIcons.length) return null

    const [name, Icon] = filteredIcons[index]
    return (
      <div
        key={key}
        style={style}
        className={`transition-scale3d duration-500 delay-0 ease-in-out pre-jello-horizontal flex items-center justify-center cursor-pointer ${
          selectedIcon === name ? "jello-horizontal-normal bg-primary text-primary-foreground dark:bg-zinc-900" : ""
        }`}
        onClick={() => onSelectIcon(name)}
      >
        {/* <Icon size={64} />
        <ShiningIcon
        iconFamily={Icon.family}
        icon={Icon.icon}
        fill="#000000"
        strokeWidth={2}
        stroke="#c3c3c3"
        className=""
        padding={12}
        size={48}
        onClick={() => onSelectIcon(Icon)}
        field1={Icon.label}
        field2={Icon.value}
        /> */}
        <LightGrid name={Icon.name} description={Icon.label} icon={<Icon />} />
        {selectedIcon === name ? <span className="relative top-2 right-2 text-emerald-500 z-50"><CheckIcon/></span> : ""}
      </div>
    )
  }

//   return (
//     <div className={`space-y-4 ` + className + ``}>
//       <div>
//         <Label htmlFor="iconSearch" className="font-semibold tracking-wide text-zinc-800 mb-1">Search Icons</Label>
//         <Input
//           id="iconSearch"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           placeholder="Search icons..."
//         />
//       </div>
//       <div>
//         <Label htmlFor="tagFilter" className="font-semibold tracking-wide text-zinc-800 mb-1">Filter by Tags</Label>
//         <MultiSelect
//           id="tagFilter"
//           options={IconTags.map((tag) => ({ label: `${tag.Tag} (${numberWithCommas(tag.Count)})`, value: tag.Tag, Hex: tag.Hex }))}
//           selected={selectedTags}
//           onChange={setSelectedTags}
//         />
//       </div>
//       <div>
//         <Label htmlFor="iconSetFilter" className="font-semibold tracking-wide text-zinc-800 mb-1">Filter by Icon Sets</Label>
//         <MultiSelect
//           id="iconSetFilter"
//           // eslint-disable-next-line @next/next/no-img-element
//           options={iconSets.map((set) => ({ label: `${set.name} (${numberWithCommas(set.count)})`, value: set.value, logo: set.logo }))}
//           selected={selectedIconSets}
//           onChange={setSelectedIconSets}
//         />
//       </div>
//       <div className="h-96">
//         <AutoSizer>
//           {({ width, height }) => (
//             <Grid
//               cellRenderer={renderIcon}
//               columnCount={4}
//               columnWidth={width / 4}
//               height={height}
//               rowCount={Math.ceil(filteredIcons.length / 4)}
//               rowHeight={64}
//               width={width}
//             />
//           )}
//         </AutoSizer>
//       </div>
//     </div>
//   )
// }

  const renderIcons = ({ columnIndex, key, rowIndex, style, isScrolling }: any) => {
    const index = rowIndex * 4 + columnIndex
    if (index >= filteredIcons.length) return null
    const styles = { color: '#000000' }
    const [name, Icon] = filteredIcons[index]
    const boxSize = 115;
    
    const IconComponent = () => {
      return(
        //   <ShineBorderMini
        //   className="text-2xl font-bold text-center capitalize"
        // >
        //   <ShinyButton>
        //   <div className="h-[115px] w-[115px] flex items-center justify-center ">
          <div className="relative left-0 top-0 min-w-[115px] max-w-[115px] w-[115px] max-h-[115px] h-[115px] min-h-[115px] flex flex-1 mt-0 rounded-lg bg-black/50 text-7xl">
          {/* <span className="scale-[.5]">
          <MetallicCard
          // title="title"
          // content="content"
          />
          </span> */}
           <StyledWrapper>
        {/* <div className="outer"> */}
          {/* <div className="dot" /> */}
          {/* <div className="card"> */}
            {/* <div className="ray" />
            <div className="text"> */}
                      {/* <ShiningIcon
                          key={key} // Add a unique key prop
                          iconFamily={Icon.family}
                          icon={Icon.value}
                          fill={"#ffffff"}
                          strokeWidth={0.5}
                          stroke={"#F43F5E"}
                          size={115}
                          padding={5}
                          field1={Icon.id}
                          field2={Icon.label}
                          className="w-[115px] h-[110px] p-3 text-center text-white align-middle cursor-pointer rounded-lg hover:border-rose-500 focus:text-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both]"
                          // className="icon absolute left-0 top-0 max-w-[130px] w-[130px] max-h-[115px] h-[115px] p-3 text-center text-white align-middle cursor-pointer rounded-lg border-2 border-black border-outlay hover:border-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both] hover:bg-black active:bg-black active:border-dashed active:border-4 active:border-emerald-500 active:text-emerald-500 focus:border-dashed focus:border-4 focus:border-emerald-500 focus:text-emerald-500"
                          // className={isSelected ? "max-w-[150px] w-[150px] max-h-[150px] h-[150px] absolute top-0 -left-0 p-3 backdrop-blur-lg text-center text-white align-middle cursor-pointer rounded-lg hover:border-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both] hover:bg-emerald-500 active:bg-black active:border-dashed active:border-4 active:border-emerald-500 active:text-emerald-500 focus:border-dashed focus:border-4 focus:border-emerald-500 focus:text-emerald-500" : "max-w-[150px] w-[150px] max-h-[150px] h-[150px] p-3 text-center text-white align-middle cursor-pointer rounded-lg hover:border-rose-500 hover:text-rose-500 transition-all hover:animate-[wiggle_1s_cubic-bezier(.36,.07,.19,.97)_both] hover:bg-black active:bg-black active:border-dashed active:border-4 active:border-emerald-500 active:text-emerald-500 focus:border-dashed focus:border-4 focus:border-emerald-500 focus:text-emerald-500"}
                          onClick={() => onSelectIcon(selectedIcon)}
                      /> */}
            {/* </div> */}
            <LightGrid icon={<Icon />} />
            <div className="content">{Icon.label}</div>
            {/* <div className="line topl" />
            <div className="line leftl" />
            <div className="line bottoml" />
            <div className="line rightl" /> */}
          {/* </div> */}
        {/* </div> */}
      </StyledWrapper>
                      
                 
           
              {/* </MetallicCard> */}  
              </div>
       
  
      );
    }
//       return (
  
//         <div key={key} style={style} className="items-center justify-center block">
//           {isScrolling ? (
//             <div className="block">
//               <Skeleton className="ml-5 bg-primary/40" width={20} height={6} enableAnimation={true} duration={.5} borderRadius={12} baseColor="#333333" highlightColor="#F43F5E" inline={false} />
//               <Skeleton className="items-center inline-block mx-6 align-middle bg-primary/40" width={40} height={40} enableAnimation={true} duration={.5} borderRadius={100} baseColor="#333333" highlightColor="#F43F5E" inline={false} />
              
//               <Skeleton className="ml-5 bg-primary/40" width={60} height={6} enableAnimation={true} duration={.5} borderRadius={12} baseColor="#333333" highlightColor="#F43F5E" inline={false} />
//             </div>
//           ) : (
//             <div className="items-center inline-block m-2 align-middle">
//             {IconComponent}
//             </div>
//           )}
//         </div>
//       );
//     };
    return (
      <div
        key={key}
        style={styles}
        className={`flex items-center w-[115px] h-[115px] justify-center cursor-pointer bg-primary dark:bg-zinc-500 ${
          selectedIcon === name ? "bg-primary text-primary-foreground" : ""
        }`}
        onClick={() => onSelectIcon(name)}
      >
        {/* <div className="h-[115px] w-[115px] flex items-center justify-center "> */}
        {/* <FlipCard icon={<Icon />} name={name} description="" /> */}
        {/* <ThreeDCard icon={<Icon />} name={name} description="" /> */}
        {/* <GlowCard icon={<Icon />} name={name} description="" /> */}
        {/* <IconCard icon={<Icon />} name={name} description="" /> */}
        {/* <ClassyCard icon={<Icon />} name={name} description="" /> */}
         {/* <SpinCard icon={<Icon />} name={name} description="" /> */}
        {/* <WaveCard icon={<Icon />} name={name} description="" /> */}
        <IconComponent />
       {selectedIcon === name ? <span className="text-emerald-500 text-7xl"><CheckIcon className="text-emerald-500" /></span> : ""}
        {/* <Icon size={48} /> */}
        {/* </div> */}
{/* <div
          className={cn(
            "absolute -left-24 -top-5 h-[200%] w-12 rotate-[30deg] scale-y-150 bg-white/40 transition-all duration-700 ease-in-out delay-700 group-hover:left-[calc(100%+1rem)]",
          )}
        />
        <div
        className={cn(
          "absolute -left-24 -top-5 h-[200%] w-4 rotate-[30deg] scale-y-150 bg-white/40 transition-all duration-700 ease-in-out delay-1000 group-hover:left-[calc(100%+1rem)]",
        )}
        /> */}
      </div>
    )
  }

  return (
    
    <motion.div
    initial={{ width: 500, height: 500 }}
    animate={{ width: 1200, height: 900 }}
    exit={{ width: 500, height: 500 }}
    transition={{
      delay: 0.2,
      type: "tween",
      ease: "easeOut",
      duration: 0.8,
    }}
   className={`space-y-4 w-[1400px] ` + className + ``}>
      <div className="grid grid-cols-6 grid-rows-5 gap-0">
      <div className="col-span-3 max-h-16 h-16 mb-2">
      <div>
        <Label htmlFor="iconSearch" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Search Icons</Label>
        <Input
          className="w-[95%] dark:text-zinc-300 dark:bg-zinc-900 h-10 px-3"
          id="iconSearch"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search icons..."
        />
      </div>
      </div>
    <div className="col-span-3 row-start-2 max-h-16 h-16 mb-2">
      <div className="w-[95%]">
        <Label htmlFor="tagFilter" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Filter by Tags</Label>
        <MultiSelect
          className="h-10 px-3"
          id="tagFilter"
          options={IconTags.map((tag) => ({ label: `${tag.Tag} (${numberWithCommas(tag.Count)})`, value: tag.Tag, Hex: tag.Hex }))}
          selected={selectedTags}
          onChange={setSelectedTags}
        />
      </div>
      </div>
    <div className="col-span-3 row-start-3 max-h-16 h-16 mb-2">
      <div className="w-[95%]">
        <Label htmlFor="iconSetFilter" className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Filter by Icon Sets</Label>
        <MultiSelect
          className="h-10 px-3"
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
    <div className="col-span-3 row-span-3 col-start-4 w-[95%] h-full bg-primary dark:bg-zinc-900 dark:text-zinc-300 rounded-lg border z-50 mr-0 ml-[5%] -mt-[3%]">
    {/* <Slider items={people} /> */}
    {/* Selected Icon: {selectedIcon.name} */}
    {/* // ... */}

<div className="col-span-3 row-span-3 col-start-4 w-[95%] h-full bg-primary dark:bg-zinc-900 dark:text-zinc-300 rounded-lg border z-50 mr-0 ml-[5%] -mt-[3%]">
  
<div className="grid grid-cols-1 grid-rows-1 gap-2 max-h-12 h-12">
    <div >
    <div className="flex flex-row items-center justify-center mt-4">
      <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Icon Size:</Label>
      <Input
        type="number"
        value={iconSize}
        onChange={(e) => setIconSize(parseInt(e.target.value))}
        className="w-20 h-10 px-3"
      />
    </div>
    <div className="flex flex-row items-center justify-center mt-4">
      <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Icon Color:</Label>
      <input
        type="color"
        value={iconColor}
        onChange={(e) => setIconColor(e.target.value)}
        className="w-20 h-10"
      />
    </div>
    <div className="flex flex-row items-center justify-center mt-4">
      <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Stroke Width:</Label>
      <Input
        type="number"
        value={strokeWidth}
        onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
        className="w-20 h-10 px-3"
      />
    </div>
    <div className="flex flex-row items-center justify-center mt-4">
      <Label className="font-semibold tracking-wide text-zinc-800 dark:text-zinc-300 mb-1">Stroke Color:</Label>
      <input
        type="color"
        value={strokeColor}
        onChange={(e) => setStrokeColor(e.target.value)}
        className="w-20 h-10"
      />
    </div>

    </div>
    <div >

    <div className="relative flex flex-col items-center justify-center h-full">
    <ShiningIcon
      iconFamily={selectedIcon?.iconFamily}
      icon={selectedIcon?.icon}
      size={iconSize}
      fill={iconColor}
      strokeWidth={strokeWidth}
      stroke={strokeColor}
    />
   <h2>{selectedIcon?.iconFamily}/{selectedIcon?.icon}</h2>
   {/* <DynamicIcon
         iconFamily={selectedIcon?.iconFamily}
         icon={selectedIcon?.icon}
         size={iconSize}
         fill={iconColor}
         strokeWidth={strokeWidth}
         stroke={strokeColor}
   /> */}
   {/* <IconLoader
        iconSet="fa" // Font Awesome icons (change as needed)
        iconName="FaBeer" // Specific icon name
        size={40} // Optional size
        color="goldenrod" // Optional color (fill)
        strokeWidth={2} // Optional stroke width
        strokeColor="black" // Optional stroke color
         /> */}
          {/* <ShiningIcon
                   iconFamily="si"
                   icon="SiGhostery"
                   size={48}
                   fill="#000000"
                   strokeWidth={5}
                   stroke="#c8c8c8"
                   /> */}
  </div>

    </div>
</div>
    
  
</div>
{/* 
// ...
      <DynamicIcon iconFamily={selectedIconvalue} icon={selectedIcon.label} /> */}
    <Slider className="mx-auto"/>
    </div>
    <div className="col-span-6 row-start-4 max-h-16 h-16 mb-2">
    <Label className="text-lg bg-gradient-to-b from-blue-700 via-blue-500 to-blue-700 text-transparent bg-clip-text">{totalResults} icons found...</Label>
      <AnimatePresence mode="popLayout">
      <motion.div
       initial={{ scale: 0, opacity: 0}}
       animate={{ scale: 1, opacity: 1}}
       exit={{ scale: 0, opacity: 0 }}
       transition={{
         delay: 1.2,
         type: "tween",
         ease: "easeOut",
         duration: 1,
       }}
      className="min-h-fit h-[600px] w-fit overflow-x-hidden no-scrollbar rounded-lg border-2 bg-zinc-100 dark:bg-zinc-800 border-zinc-950">
        
      
      {/* <AnimatedNumber /> */}
        <AutoSizer className="grid grid-flow-col auto-cols-max gap-4 min-w-[640px] sm:min-w-[640px] md:min-w-[768px] lg:min-w-[1024px] xl:min-w-[1200px] w-[640px] sm:w-[640px] md:w-[768px] lg:w-[1024px] xl:-[1200px] overflow-x-hidden bg-zinc-100">
          {({ width, height }) => (
            <Grid
              cellRenderer={renderIcon}
              columnCount={7}
              columnWidth={width /7}
              height={height}
              rowCount={Math.ceil(filteredIcons.length / 7)}
              rowHeight={115}
              width={width}

            />
          )}
        </AutoSizer>
      </motion.div>
      </AnimatePresence>
      </div>
      </div>
    </motion.div>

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
      right: calc(100% - 35px);
    }
    50% {
      top: calc(100% - 30px);
      right: calc(100% - 35px);
    }
    75% {
      top: calc(100% - 30px);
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
    width: 150px;
    height: 150px;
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

  function CheckIcon(props) {
    return (
      <svg
        {...props}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={3}
      >
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            delay: 0.2,
            type: "tween",
            ease: "easeOut",
            duration: 1,
          }}
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5 13l4 4L19 7"
        />
      </svg>
    );
  }
  