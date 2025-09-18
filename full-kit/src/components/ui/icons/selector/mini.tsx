"use client"

import React, { useState, useMemo, useEffect, JSX, SVGProps, useRef } from "react";
import { Label } from "@/components/ui/label";
import { FancyBox } from "@/components/ui/multi-select/multi-select-icon-sets";
import { FancyTagsBox } from "@/components/ui/multi-select/multi-select-tags";
import { Grid, AutoSizer } from "react-virtualized";
import { motion, AnimatePresence, useDragControls, useAnimationControls, useCycle } from "framer-motion";
import { DynamicIcon } from "@/components/ui/icons/dynamic/dynamic-icon";
import ShiningIcon from "@/components/ui/icons/shiny/shiny-icon-alt-mini";
import styled from 'styled-components';
import ICONTAGS from "@/components/ui/icons/data/iconTags";
import iconSets from "@/components/ui/icons/data/iconSets";
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { FloatingInput, FloatingLabel } from "@/components/ui/floating-label-input";
import { Particles } from "@/components/ui/canvas/hexta/particles";
import { cn } from "@/lib/utils";
import * as Ai from "react-icons/ai";
import * as Bs from "react-icons/bs";
import * as Bi from "react-icons/bi";
import * as Ci from "react-icons/ci";
import * as Cg from "react-icons/cg";
import * as Di from "react-icons/di";
import * as Fi from "react-icons/fi";
import * as Fc from "react-icons/fc";
import * as Fa from "react-icons/fa";
import * as Fa6 from "react-icons/fa6";
import * as Gi from "react-icons/gi";
import * as Go from "react-icons/go";
import * as Gr from "react-icons/gr";
import * as Hi from "react-icons/hi";
import * as Hi2 from "react-icons/hi2";
import * as Im from "react-icons/im";
import * as Lia from "react-icons/lia";
import * as Io from "react-icons/io";
import * as Io5 from "react-icons/io5";
import * as Lu from "react-icons/lu";
import * as Md from "react-icons/md";
import * as Pi from "react-icons/pi";
import * as Rx from "react-icons/rx";
import * as Ri from "react-icons/ri";
import * as Si from "react-icons/si";
import * as Sl from "react-icons/sl";
import * as Tb from "react-icons/tb";
import * as Tfi from "react-icons/tfi";
import * as Ti from "react-icons/ti";
import * as Vsc from "react-icons/vsc";
import * as Wi from "react-icons/wi";

export interface IconSelectorProps {
  selectedIcon: {
    iconFamily: string;
    icon: string;
  };
  onSelectIcon: (icon: { iconFamily: string; icon: string }) => void;
  className?: string;
  direction?: "top" | "right" | "bottom" | "left";
  style?: React.CSSProperties;
}

function numberWithCommas(x: number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function MiniIconSelector({ selectedIcon, onSelectIcon, className, direction, style }: IconSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedIconSets, setSelectedIconSets] = useState<string[]>([]);
  const [totalResults, setTotalResults] = useState<number>(0);
  const [filteredResults, setFilteredResults] = useState<any>([]);
  const [formattedResults, setFormattedResults] = useState<string>("0");  
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [windowVisibility, setWindowVisibility] = useState("hidden");
  const [iconSize, setIconSize] = useState(58);
  const [iconColor, setIconColor] = useState('#ffffff');
  const [fillColor, setFillColor] = useState('#ffffff');
  const [padding, setPadding] = useState(10);
  const [strokeWidth, setStrokeWidth] = useState(0);
  const [strokeColor, setStrokeColor] = useState('rgb(30,30,30)');
  const [userSelectedIcon, setUserSelectedIcon] = useState('bs/BsPlusSquareDotted');
  const [library, setLibrary] = useState<string | null>(null);
  const controls = useDragControls();

  const filteredIcons = useMemo(() => {
    const allIcons = [
      // ...Object.entries(Icons),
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
      ...Object.entries(Wi),
    ];

    return allIcons.filter(([name]) => {
      const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => name.toLowerCase().includes(tag.toLowerCase()));
      const matchesIconSets = selectedIconSets.length === 0 || selectedIconSets.includes(name.substring(0, 2).toLowerCase()) || selectedIconSets.includes(name.substring(0, 3).toLowerCase());
      return matchesSearch && matchesTags && matchesIconSets;
    });
  }, [searchTerm, selectedTags, selectedIconSets]);

  useEffect(() => {
    setTotalResults(filteredIcons.length);
    setFormattedResults(numberWithCommas(Number(filteredIcons.length)));
      // console.log("filteredIcons changed:", filteredIcons);
  }, [filteredIcons]);

  // function handleUserSelectedIcon(iconName: string) {
  //   const lib = iconName.substring(0, 2).toLowerCase();
  //   setLibrary(lib);
  //   const iconFullName = `${lib}/${iconName}`;
  //   setUserSelectedIcon(iconFullName);
  //   localStorage.setItem("userSelectedIcon", iconName);
  //   localStorage.setItem("userSelectedIconLibrary", lib);
  //   localStorage.setItem("userSelectedIconName", iconFullName);
  // }
function getSubstringBeforeSecondCapital(str: string) {
  const match = str.match(/[A-Z]/g); // Find all capital letters
  if (match && match.length >= 2) {
    const secondCapitalIndex = str.indexOf(match[1]); // Get the index of the second capital letter
    return str.substring(0, secondCapitalIndex); // Extract substring before the second capital letter
  }
  return str; // Return the original string if less than 2 capital letters
}

function getSubstringBeforeSecondCapitalOrNumber(str: string) {
  const match = str.match(/^[^A-Z0-9]*[A-Z0-9][^A-Z0-9]*[A-Z0-9]/);
  return match ? str.slice(0, match.index! + match[0].length - 1) : str;
}

function getSubstringFromSecondCapital(str: string) {
  const match = str.match(/[A-Z]/g); // Find all capital letters
  if (match && match.length >= 2) {
    const secondCapitalIndex = str.indexOf(match[1]); // Get the index of the 2nd capital letter
    return str.substring(secondCapitalIndex); // Extract substring starting from that index
  }
  return ''; // Return an empty string if there aren't 2 capital letters
}

  function handleUserSelectedIcon(icon: string) {

    // const lib = icon.substring(0,2).toLowerCase();
    const iconTitleString = getSubstringFromSecondCapital(icon)
    const iconTitle = iconTitleString.replace(/([A-Z])/g, ' $1').trim(); // get proper icon title
    const lib = getSubstringBeforeSecondCapitalOrNumber(icon).toLowerCase(); // get icon library
    console.log("Icon Library: ", lib, "Icon Title: ", iconTitle);
    setLibrary(lib);
    const iconName = lib + '/' + icon;
    console.log("library:", lib, " icon:", icon, " iconName:", iconName);
    onSelectIcon({iconFamily: lib, icon: iconName});
    setUserSelectedIcon(iconName);
    localStorage.setItem("userSelectedIcon", icon);
    localStorage.setItem("userSelectedIconLibrary", lib);
    localStorage.setItem("userSelectedIconName", iconName);
    localStorage.setItem("userSelectedIconDisplayName", iconTitle);
  }
  
  const renderIcon = ({ columnIndex, key, rowIndex, style }: any) => {
    const index = rowIndex * 7 + columnIndex;
    if (index >= filteredIcons.length) return null;
        const [name, Icon] = filteredIcons[index];

const lib = getSubstringBeforeSecondCapitalOrNumber(Icon.name).toLowerCase();
const iconTitleString = getSubstringFromSecondCapital(Icon.name)
const iconTitle = iconTitleString.replace(/([A-Z])/g, ' $1').trim(); // get proper icon title

    return (
      <div
        key={key}
        style={style}
        className={`transition-scale3d ml-2 z-999 duration-500 ease-in-out flex items-center text-white justify-center cursor-pointer ${userSelectedIcon === Icon.name ? "jello-horizontal bg-transparent text-primary-foreground dark:bg-transparent" : "jello-horizontal bg-transparent text-primary-foreground dark:bg-transparent"}`}
        onClick={(e) => { e.stopPropagation(); handleUserSelectedIcon(Icon.name); }}
      >
      <AnimatePresence mode="popLayout">
        <ShiningIcon
        iconFamily={lib}
        icon={Icon.name}
        fill={iconColor}
        strokeWidth={strokeWidth}
        stroke={strokeColor}
        className="mx-auto rounded-sm bg-black/90 backdrop-blur-md"
        padding={padding}
        size={iconSize}
        onClick={() => handleUserSelectedIcon(Icon.name)}
        field1={Icon.name}
        field2 ={iconTitle}
        />
      </AnimatePresence>
        {/* <StyledWrapper>
          <LightGrid icon={<Icon />} name={Icon.name} description={Icon.label} />
        </StyledWrapper> */}
        {userSelectedIcon === Icon.name ? <CheckIcon className="absolute w-[6px] h-[6px] text-emerald-500 z-50" /> : ""}
      </div>
    );
  };

  const tabs = iconSets.map((tab) => ({
    id: tab.id,
    label: (
      <Image
        src={tab.logo}
        width={24}
        height={24}
        alt={tab.name}
      />
    ),
  }));

  function IconSelectorPopover() {
    const [isOpen, setIsOpen] = useState(false);
    const handleSubmit = (note: string) => {
      console.log("Submitted note:", note);
    };

    const top = {
      hidden: {
        y: "-100vh",
        opacity: 0,
      },
      visible: {
        y: -700,
        opacity: 1,
        transition: {
          duration: 0.1,
          type: "spring",
          damping: 25,
          stiffness: 500,
        },
      },
      exit: {
        y: "100vh",
        opacity: 0,
      },
    };
    const right = {
      hidden: {
        y: "-100vh",
        opacity: 0,
      },
      visible: {
        x: 150,
        y: -350,
        opacity: 1,
        transition: {
          duration: 0.1,
          type: "spring",
          damping: 25,
          stiffness: 500,
        },
      },
      exit: {
        y: "100vh",
        opacity: 0,
      },
    };
    const bottom = {
      hidden: {
        y: "-100vh",
        opacity: 0,
      },
      visible: {
        y: 50,
        x: -225,
        opacity: 1,
        transition: {
          duration: 0.1,
          type: "spring",
          damping: 25,
          stiffness: 500,
        },
      },
      exit: {
        y: "100vh",
        opacity: 0,
      },
    };
    const left = {
      hidden: {
        y: "-100vh",
        opacity: 0,
      },
      visible: {
        x: -650,
        y: -350,
        opacity: 1,
        transition: {
          duration: 0.1,
          type: "spring",
          damping: 25,
          stiffness: 500,
        },
      },
      exit: {
        y: "100vh",
        opacity: 0,
      },
    };

    const controls = useAnimationControls();
// const randColor = "#" + ((1 << 24) * Math.random() | 0).toString(16).padStart(6, "0");
const randomNumber = Math.random(); // Generates a random number between 0 and 1
  const randomColor = "#" + ((1 << 24) * randomNumber | 0).toString(16).padStart(6, "0"); // Converts the random number to a hex color  

    return (
      <div className="z-999">
        <div className="absolute top-2 z-999 hover:cursor-pointer customScrollbar" onClick={() => controls.start('visible')}>
          <Button variant="ghost" size="icon" className="w-full mx-1" style={style} >
          {userSelectedIcon ? (
            <DynamicIcon
              iconName={userSelectedIcon}
              size={24}
              color={style?.color || "#ffffff"}
              fill={style?.color || "#ffffff"}
              strokeColor="#000000"
              strokeWidth={0}
              className="mx-auto rounded-sm"
            />
          ) : (
            <DynamicIcon
              iconName={selectedIcon.icon}
              size={24}
              color="#ffffff"
              fill="#ffffff"
              strokeColor="#000000"
              strokeWidth={0}
              className="mx-auto rounded-sm"
            />
          )}
          </Button>
        </div>
        <StyledWrapper>
          <motion.div
            variants={direction === "top" ? top : direction === "right" ? right : direction === "bottom" ? bottom : left}
            initial="hidden"
            animate={controls}
            exit="exit"
            onKeyDown={(e) => e.stopPropagation()}
            onKeyUp={(e) => e.stopPropagation()}
          className={`absolute z-999 top-3 space-y-2 border-2 border-[#000000] no-scrollbar rounded-lg bg-[#000000]/80 hover:bg-[#000000]/90  hover:cursor-pointer max-w-[600px] max-h-[600px] h-[600px] w-[600px] ` + className + ``}
          >
    <div className="flex flex-col items-center">
        <Particles
        className="absolute top-0 left-0 w-full h-full"
        quantity={600}
        staticity={10}
        size={0.4}
        ease={80}
        refresh={false}
        color={randomColor}
        vx={-0.01}
        vy={-0.01}
        />
      <div className="max-h-20 grid grid-cols-6 grid-rows-2 gap-2 P-2 min-w-[450px] sm:min-w-[450px] md:min-w-[500px] lg:min-w-[550px] xl:min-w-[600px] sm:w-[450px] md:w-[500px] lg:w-[550px] xl:w-[600px]">
        <div className="h-8 col-span-2 col-start-1 row-start-1 mx-2 mb-2 min-h-4 max-h-8">
          <div className="relative top-1 ml-[0px]">
                  {/* <InputWithLabel /> */}
                  <FloatingInput
                    id="iconSearch"
                    className="ml-0 bg-transparent flex shadow-sm rounded-md backdrop-blur-md dark:backdrop-blur-md copy-text min-h-4 max-h-[28px] min-w-full h-[28px] w-[150px] border-1 dark:border-2 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0"
                    placeholder="Search icons..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && setSearchTerm(e.target.value) && e.stopPropagation()}
                    onKeyUp={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()} 
                    />
                  <FloatingLabel
                    className="inline-flex text-white bg-black/0 field-sizing-content"
                    // placeholder="Search icons..."
                    onFocus={() => setIsInputFocused(true)}
                    onClick={(e) => e.stopPropagation()} 
                    value={searchTerm}
                    onBlur={(e) => {
                      if (!isInputFocused) {
                        setIsOpen(false);
                      }
                    }}
                    onChange={(e: { target: { value: React.SetStateAction<string>; }; stopPropagation: () => void; }) => {
                      setSearchTerm(e.target.value)
                      setIsInputFocused(true)
                      e.stopPropagation()
                    }}
                    onKeyPress={(e) => e.key === "Enter" && setSearchTerm(e.target.value)}
                    autoFocus
                  >
                  </FloatingLabel>
          </div>
        </div>
        <div className="h-8 col-span-2 col-start-3 row-start-1 mt-1 min-h-8 max-h-8">
          <div className="w-[95%]" id="tagFilter">
            {/* <Label htmlFor="tagFilter" className="mb-1 font-semibold tracking-wide text-zinc-800 dark:text-zinc-300">Tags</Label> */}
            <FancyTagsBox
              className="w-[95%] ml-0 bg-transparent flex shadow-sm rounded-md backdrop-blur-md dark:backdrop-blur-md min-h-[28px] max-h-[28px] min-w-full h-[28px] w-[150px] border-1 dark:border-2 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0"
              onClick={(e) => e.stopPropagation()} 
              value={selectedTags}
              selected={selectedTags}
              onChange={(value: string[]) => setSelectedTags(value) && setIsOpen(true) && e.stopPropagation()}
              // onValueChange={(value: string[]) => setSelectedTags(value)}
              options={ICONTAGS.map((tag) => ({ 
                label: `${tag.Tag} (${numberWithCommas(tag.Occurances)})`, 
                value: tag.Tag, 
                hex: tag.Hex 
              }))}
            />
           
          </div>
        
        </div>
        <div className="h-8 col-span-2 col-start-5 row-start-1 mt-1 min-h-8 max-h-8">
          <div className="w-[95%]">
            {/* <Label htmlFor="iconSetFilter" className="mb-1 font-semibold tracking-wide text-zinc-800 dark:text-zinc-300">Filter by Icon Sets</Label> */}
            <FancyBox
              className="w-[95%] ml-0 bg-transparent flex shadow-sm rounded-md backdrop-blur-md dark:backdrop-blur-md min-h-[28px] max-h-[28px] min-w-full h-[28px] w-[150px] border-1 dark:border-2 border-[#52525b] text-10px focus:ring-0 focus:ring-[#52525b] focus:outline-0 focus:outline-[#52525b] focus:border-b-2 focus:border-b-emerald-500 focus:border-[#52525b] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:ring-[#52525b] active:ring-0 active:ring-[#52525b] active:outline-0 active:outline-[#52525b] active:border-0 active:border-emerald-500 active-visible:ring-0"
              id="iconSetFilter"
              value={selectedIconSets}
              // onValueChange={(value: string[]) => setSelectedIconSets(value)}
              selected={selectedIconSets}
              onChange={(value: string[]) => setSelectedIconSets(value) && e.stopPropagation()}
              options={iconSets.map((set) => ({
                label: `${set.name} (${numberWithCommas(set.count)} icons)`,
                value: set.value,
                logo: set.logo,
              }))}
            />
          </div>
        </div>
   
        <div className="mt-2 relative col-start-1 col-span-6 row-start-2 min-h-[514px] max-h-[600px] h-[600px]">
          <Label className="ml-3 text-lg font-bold text-transparent font-Spacetime bg-gradient-to-b from-blue-700 via-blue-500 to-blue-700 bg-clip-text">{formattedResults} icons found...</Label>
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
              className="relative bottom-0 max-h-[634px] min-h-[514px] grid grid-flow-col auto-cols-max gap-0 overflow-y-hidden h-[auto] no-scrollbar rounded-t-none rounded-b-lg border-2 dark:bg-transparent border-black min-w-[350px] sm:min-w-[350px] md:min-w-[400px] lg:min-w-[400px] xl:min-w-[600px] w-[596px] sm:w-[496px] md:w-[546px] lg:w-[596px] xl:w-[596px] overflow-x-hidden bg-transparent no-scrollbar">


              {/* <AnimatedNumber /> */}
              <AutoSizer className="relative -ml-1 max-h-[634px] min-h-[514px] grid grid-flow-col auto-cols-max gap-0 overflow-y-scroll h-[auto] no-scrollbar min-w-[346px] sm:min-w-[346px] md:min-w-[396px] lg:min-w-[396px] xl:min-w-[596px] w-[596px] sm:w-[496px] md:w-[546px] lg:w-[596px] xl:w-[596px] overflow-x-hidden bg-transparent customScrollbar">
                {({ width, height }) => (
                  <Grid
                    cellRenderer={renderIcon}
                    columnCount={7}
                    columnWidth={width / 7.2}
                    height={height}
                    rowCount={Math.ceil(filteredIcons.length / 7)}
                    rowHeight={68}
                    width={Math.min(width, window.innerWidth - 40)}
                    data={filteredIcons}
                    style={style} 
                  />
                )}
              </AutoSizer>
            </motion.div>
          
        </div>
      </div>
    </div>
</motion.div>
</StyledWrapper>

      </div>
    )
  }
  return (
    <div>
      <IconSelectorPopover />
    </div>
  )
}

const StyledWrapper = styled.div`
  .outer {
    width: 500px;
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
    z-index: 999;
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
    z-index: 999;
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
  }
  .customScrollbar: {
      ::-webkit-scrollbar: {
        width: 8px,
        height: 8px
      },
      ::-webkit-scrollbar-track: {
        background: #263238
      },
      ::-webkit-scrollbar-thumb': {
        background: #FF3D00
      },
      ::-webkit-scrollbar-thumb:hover: {
        background: #fff
      }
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

const useDimensions = ref => {
  const dimensions = useRef({ width: 0, height: 0 });

  useEffect(() => {
    dimensions.current.width = ref.current.offsetWidth;
    dimensions.current.height = ref.current.offsetHeight;
  }, []);

  return dimensions.current;
};

const Path = props => (
  <motion.path
    fill="transparent"
    strokeWidth="3"
    stroke="hsl(0, 0%, 18%)"
    strokeLinecap="round"
    {...props}
  />
);

const MenuToggle = ({ toggle }) => (
  <button onClick={toggle}>
    <svg width="23" height="23" viewBox="0 0 23 23">
      <Path
        variants={{
          closed: { d: "M 2 2.5 L 20 2.5" },
          open: { d: "M 3 16.5 L 17 2.5" }
        }}
      />
      <Path
        d="M 2 9.423 L 20 9.423"
        variants={{
          closed: { opacity: 1 },
          open: { opacity: 0 }
        }}
        transition={{ duration: 0.1 }}
      />
      <Path
        variants={{
          closed: { d: "M 2 16.346 L 20 16.346" },
          open: { d: "M 3 2.5 L 17 16.346" }
        }}
      />
    </svg>
  </button>
);


const variants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 }
    }
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 }
    }
  }
};

const colors = ["#FF008C", "#D309E1", "#9C1AFF", "#7700FF", "#4400FF"];

const MenuItem = ({ i }) => {
  const style = { border: `2px solid ${colors[i]}` };
  return (
    <motion.li
      variants={variants}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="icon-placeholder" style={style} />
      <div className="text-placeholder" style={style} />
    </motion.li>
  );
};

const variants2 = {
  open: {
    transition: { staggerChildren: 0.07, delayChildren: 0.2 },
  },
  closed: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const Navigation = () => (
  <motion.ul variants={variants2}>
    {[0, 1, 2, 3, 4].map((i) => (
      <MenuItem i={i} key={i} />
    ))}
  </motion.ul>
);

const itemIds = [0, 1, 2, 3, 4];


const sidebar = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
    transition: {
      type: "spring",
      stiffness: 20,
      restDelta: 2
    }
  }),
  closed: {
    clipPath: "circle(30px at 40px 40px)",
    transition: {
      delay: 0.5,
      type: "spring",
      stiffness: 400,
      damping: 40
    }
  }
};

export const Example = () => {
  const [isOpen, toggleOpen] = useCycle(false, true);
  const containerRef = useRef(null);
  const { height } = useDimensions(containerRef);

  return (
    <motion.nav
      initial={false}
      animate={isOpen ? "open" : "closed"}
      custom={height}
      ref={containerRef}
      className={isOpen ? "h-[514px] z-999999" : ""}
    >
      <motion.div className="bg-black background" variants={sidebar} />
      <Navigation />
      <MenuToggle toggle={() => toggleOpen()} />
    </motion.nav>
  );
};
