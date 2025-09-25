"use client"

import { useEffect, useState } from "react"
import {
  BlocksIcon,
  CircleIcon,
  HexagonIcon,
  OctagonIcon,
  PentagonIcon,
  SquareIcon,
  TriangleIcon,
} from "lucide-react"

import {
  Dock,
  DockCard,
  DockCardInner,
  DockDivider,
} from "@/components/cult/dock/dock"
import ShiningIcon from "@/components/shiny/shiny-icon-alt"
import PatternSelectorDrawer from "@/components/backgrounds/patterns/pattern-drawer"
import Stepper from "@/app/stepper-alt"
import ShaderControls from "@/components/shader-toy/app/shaderControls-alt"
import { SearchParams } from "@/components/shader-toy/components/SearchBar"
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
import { IconContext } from "react-icons";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const updateMobileStatus = () => {
      const userAgent = navigator.userAgent
      const isSmallScreen = window.matchMedia("(max-width: 768px)").matches
      const isMobileDevice = /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(userAgent)
      setIsMobile(isSmallScreen && isMobileDevice)
    }

    updateMobileStatus()
    window.addEventListener('resize', updateMobileStatus)
    return () => window.removeEventListener('resize', updateMobileStatus)
  }, [])

  return isMobile
}

const gradientsList = [
  "https://products.ls.graphics/mesh-gradients/images/03.-Snowy-Mint_1-p-130x130q80.jpeg",
  "https://products.ls.graphics/mesh-gradients/images/04.-Hopbush_1-p-130x130q80.jpeg",
  "https://products.ls.graphics/mesh-gradients/images/06.-Wisteria-p-130x130q80.jpeg",
  "https://products.ls.graphics/mesh-gradients/images/09.-Light-Sky-Blue-p-130x130q80.jpeg",
  "https://products.ls.graphics/mesh-gradients/images/12.-Tumbleweed-p-130x130q80.jpeg",
  "https://products.ls.graphics/mesh-gradients/images/15.-Perfume_1-p-130x130q80.jpeg",
  null,
  "https://products.ls.graphics/mesh-gradients/images/36.-Pale-Chestnut-p-130x130q80.jpeg",
]

function DockAnimation() {
  const isMobile = useIsMobile()

  const StepperIcon = () => {
  
    return (
  //     <span className="items-center mx-auto w-[42px]">
  //   <ShiningIcon
  //     iconFamily="tb"
  //     icon="TbBackground"
  //     size={32}
  //     fill="#000000"
  //     strokeWidth={100}
  //     stroke="#000000"
  //     padding={0}
  //     className="bg-primary h-12 w-12 dark:bg-zinc-800 mx-auto grow flex flex-col rounded-[16px] drop-shadow-md"
  //     key="stepper"
  //   />
  // </span>
  <IconContext value={{ style: { verticalAlign: "middle", width: "32px", height: "32px", left: "10px", top: "10px"}, className: "text-white mx-auto global-class-name" }}>
  <DynamicIcon iconName="bi/BiBookmarkAltPlus"/>
  </IconContext>
    )
  };
  const ShaderIcon = () => {
    return (
  <IconContext value={{ style: { verticalAlign: "middle", width: "32px", height: "32px", left: "10px", top: "10px"}, className: "text-white mx-auto global-class-name" }}>
  <DynamicIcon iconName="rx/RxShadow"/>
  </IconContext>
    )
  };
  const PatternIcon = () => {
    return (
  <IconContext value={{ style: { verticalAlign: "middle", width: "32px", height: "32px", left: "10px", top: "10px"}, className: "text-white mx-auto global-class-name" }}>
  <DynamicIcon iconName="tb/TbBackground"/>
  </IconContext>
    )
  };
  
  const SettingsIcon = () => {
    return (
  <IconContext value={{ style: { verticalAlign: "middle", width: "32px", height: "32px", left: "10px", top: "10px"}, className: "text-white mx-auto global-class-name" }}>
  <DynamicIcon iconName="md/MdOutlineSettingsSuggest"/>
  </IconContext>
    );
  };
  
  
  const ProfileIcon = () => {
    return (
  <IconContext value={{ style: { verticalAlign: "middle", width: "32px", height: "32px", left: "10px", top: "10px"}, className: "text-white mx-auto global-class-name" }}>
  <DynamicIcon iconName="fa/FaRegUserCircle"/>
  </IconContext>
    )
  };

  const icons = [
    // <ShiningIcon
    //   iconFamily="tb"
    //   icon="TbBackground"
    //   size={32}
    //   fill="#000000"
    //   strokeWidth={25}
    //   stroke="#000000"
    //   padding={10}
    //   className="bg-primary h-8 w-8 dark:bg-zinc-800 mx-auto grow flex flex-col rounded-[16px] drop-shadow-md"
    //   key="stepper"
    // />,
    // <ShiningIcon
    //   iconFamily="rx"
    //   icon="RxShadow"
    //   size={32}
    //   fill="#000000"
    //   strokeWidth={25}
    //   stroke="#000000"
    //   padding={10}
    //   className="h-8 w-8 bg-zinc-800 dark:bg-zinc-800 mx-auto grow flex flex-col rounded-[16px] z-50 drop-shadow-md"
    //   key="shader"
    // />,
    // <ShiningIcon
    //   iconFamily="tb"
    //   icon="TbBackground"
    //   size={32}
    //   fill="#000000"
    //   strokeWidth={25}
    //   stroke="#000000"
    //   padding={10}
    //   className="bg-primary h-8 w-8 my-[25%] dark:bg-zinc-800 mx-auto grow flex flex-col rounded-[16px] drop-shadow-md"
    //   key="pattern"
    // />,
    <StepperIcon key="stepper" />,
    <ShaderIcon key="shader" />,
    <PatternIcon key="pattern" />,
    <SettingsIcon key="settings" />,
    <ProfileIcon key="profile" />,
    <TriangleIcon key="triangle" className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <SquareIcon key="square" className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <PentagonIcon key="pentagon" className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <HexagonIcon key="hexagon" className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <OctagonIcon key="octagon" className="h-8 w-8 fill-black stroke-black rounded-full" />,
    null,
    <BlocksIcon key="blocks" className="h-8 w-8 fill-black stroke-black rounded-full" />,
  ]

  const responsiveIcons = isMobile
    ? [icons[3], icons[4], icons[5], icons[0], icons[1], icons[2]]
    : icons

  const responsiveGradients = isMobile
    ? gradientsList.slice(3)
    : gradientsList

  return (
    <div className="flex items-center justify-center">
      <Dock>
        {responsiveGradients.map((src, index) =>
          src ? (
            <DockCard key={src} id={`${index}`}>
              <DockCardInner src={src} id={`${index}`}>
                {responsiveIcons[index]}
              </DockCardInner>
            </DockCard>
          ) : (
            <DockDivider key={index} />
          )
        )}
        <DockCard id="stepper">
          <DockCardInner src="" id="stepper">
            <Stepper />
          </DockCardInner>
        </DockCard>
        <DockCard id="shader-controls">
          <DockCardInner src="" id="shader-controls">
            <ShaderControls
              selectedShaderId=""
              onSelectShader={() => {}}
              isFullViewport={false}
              onToggleFullViewport={() => {}}
              open={false}
              onOpenChange={() => {}}
              onSearch={() => {}}
              onSelect={() => {}}
            />
          </DockCardInner>
        </DockCard>
        <DockCard id="pattern-selector">
          <DockCardInner src="" id="pattern-selector">
            <PatternSelectorDrawer
              onSelect={() => {}}
              onPatternResize={() => {}}
              onPatternBlendMode={() => {}}
              onPatternOpacity={() => {}}
              onColorChange={() => {}}
              onGradientChange={() => {}}
              onBgStyleChange={() => {}}
              onGradientTypeChange={() => {}}
            />
          </DockCardInner>
        </DockCard>
      </Dock>
    </div>
  )
}

export default DockAnimation

