// https://www.reactbits.dev/components/dock

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Dock from './components/Dock';
import ShiningIcon from './components/shiny-menu-icon';
import { VscHome, VscArchive , VscAccount, VscSettingsGear } from "react-icons/vsc";
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
import { IconContext } from "react-icons";
import PatternBackground from '@/components/BackgroundPattern';
import Stepper from "@/app/stepper";
import PatternSelectorDrawer from "@/components/backgrounds/patterns/pattern-drawer";
import ShaderControls from '@/components/shader-toy/app/shaderControls';
import { pattern } from "motion/react-client";
  const ShaderToyBG = dynamic(() => import("@/components/shader-toy/app/page")) 
// const DockPrimaryNav = (userSelectedPattern: React.SetStateAction<string>, userSelectedPatternSize: React.SetStateAction<number>, userSelectedPatternOpacity: React.SetStateAction<number>, userSelectedPatternBlendMode: React.SetStateAction<string>, userSelectedPatternColor: React.SetStateAction<string>, userSelectedGradientColors: any, userSelectedBgStyle: React.SetStateAction<string>, userSelectedGradientType: React.SetStateAction<string>) => {

// /**
interface DockPrimaryNavProps {
  patternProps: {
    onSelect: React.SetStateAction<string>;
    onPatternResize: React.SetStateAction<number>;
    onPatternOpacity: React.SetStateAction<number>;
    onPatternBlendMode: React.SetStateAction<string>;
    onColorChange: React.SetStateAction<string>;
    onGradientChange: any;
    onBgStyleChange: React.SetStateAction<string>;
    onGradientTypeChange: React.SetStateAction<string>;

    userSelectedPattern: React.SetStateAction<string>;
    userSelectedPatternSize: React.SetStateAction<number>;
    userSelectedPatternOpacity: React.SetStateAction<number>;
    userSelectedPatternBlendMode: React.SetStateAction<string>;
    userSelectedPatternColor: React.SetStateAction<string>;
    userSelectedGradientColors: any;
    userSelectedBgStyle: React.SetStateAction<string>;
    userSelectedGradientType: React.SetStateAction<string>;
  };
}

export default function DockPrimaryNav(props: DockPrimaryNavProps) {
  const { patternProps } = props;
  // const {
  //   userSelectedPattern,
  //   userSelectedPatternSize,
  //   userSelectedPatternOpacity,
  //   userSelectedPatternBlendMode,
  //   userSelectedPatternColor,
  //   userSelectedGradientColors,
  //   userSelectedBgStyle,
  //   userSelectedGradientType,
  // } = props;

  // Component implementation

/**
 * StepperIcon
 * @description A Stepper icon component
 * @returns A ShiningIcon component with a stepper icon
 */
  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedPattern, setSelectedPattern] = useState<string>('/patterns/png/cartographer.png');
  const [selectedPatternSize, setSelectedPatternSize] = useState<number>(20);
  const [selectedPatternOpacity, setSelectedPatternOpacity] = useState<number>(100);
  const [selectedPatternBlendMode, setSelectedPatternBlendMode] = useState<string>("normal");
  const [selectedPatternColor, setSelectedPatternColor] = useState<string>('#000000');
  const [selectedGradientColors, setSelectedGradientColors] = useState<string[]>([]);
  const [selectedBgStyle, setSelectedBgStyle] = useState<string>('solid');
  const [selectedGradientType, setSelectedGradientType] = useState<string>('linear');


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
const [openStepper, setOpenStepper] = useState(false);

const [openShader, setOpenShader] = useState(false);
const defaultShaderCode = `
  void mainImage( out vec4 fragColor, in vec2 fragCoord )
  {
      vec2 uv = fragCoord/iResolution.xy;
      vec3 col = 0.5 + 0.5*cos(iTime+uv.xyx+vec3(0,2,4));
      fragColor = vec4(col,1.0);
  }
`


  const [selectedShaderId, setSelectedShaderId] = useState('');
  const [shaderCode, setShaderCode] = useState(defaultShaderCode);
  const [isFullViewport, setIsFullViewport] = useState(false);

  const handleSelectShader = (shaderId: string) => {
    setSelectedShaderId(shaderId);
    console.log(`Selected shader: ${shaderId}`);
  };

  const handleToggleFullViewport = () => {
    setIsFullViewport(!isFullViewport);
  };

const items = [
  { icon: <Stepper openStepper={openStepper} />, label: 'Bookmarks', onClick: () => setOpenStepper(!openStepper) },
  { icon: <ShaderControls
    selectedShaderId={selectedShaderId}
    onSelectShader={handleSelectShader}
    isFullViewport={isFullViewport}
    onToggleFullViewport={handleToggleFullViewport}
    open={true}
    onOpenChange={() => {}}
    onSearch={() => {}}
    onSelect={handleSelectShader}
  />, label: 'Shaders',
  onClick: () => setOpenShader(true) },
  { icon: <><PatternSelectorDrawer
    onSelect={(userSelectedPattern: string) => setSelectedPattern(userSelectedPattern)}
    onPatternResize={(userSelectedPatternSize: number) => setSelectedPatternSize(userSelectedPatternSize)}
    onPatternBlendMode={(userSelectedPatternBlendMode: string) => setSelectedPatternBlendMode(userSelectedPatternBlendMode)}
    onPatternOpacity={(userSelectedPatternOpacity: number) => setSelectedPatternOpacity(userSelectedPatternOpacity)}
    onColorChange={(userSelectedPatternColor: string) => setSelectedPatternColor(userSelectedPatternColor)}
    onGradientChange={([value1, value2, value3]: string[]) => setSelectedGradientColors([value1, value2, value3])}
    onBgStyleChange={(userSelectedBgStyle: string) => setSelectedBgStyle(userSelectedBgStyle)}
    onGradientTypeChange={(userSelectedGradientType: string) => setSelectedGradientType(userSelectedGradientType)}
    onChange={(pattern: React.SetStateAction<null>) => handlePatternSelect(pattern)}
    openDrawer={!openDrawer}  /></>, label: 'Patterns', onClick: () => setOpenDrawer(!openDrawer) },

    {/* // onSelect={(onSelect: string) => setSelectedPattern(onSelect)}
    // onPatternResize={(onPatternResize: number) => setSelectedPatternSize(onPatternResize)}
    // onPatternOpacity={(onPatternOpacity: number) => setSelectedPatternOpacity(onPatternOpacity)}
    // onPatternBlendMode={(onPatternBlendMode: string) => setSelectedPatternBlendMode(patternProps.onPatternBlendMode)}
    // onColorChange={(onColorChange: string) => setSelectedPatternColor(onColorChange)}
    // onGradientChange={(onGradientChange: string[]) => setSelectedGradientColors(patternProps.onGradientChange)}
    // onBgStyleChange={(onBgStyleChange: string) => setSelectedBgStyle(patternProps.onBgStyleChange)}
    // onGradientTypeChange={(onGradientTypeChange: string) => setSelectedGradientType(patternProps.onGradientTypeChange)}
    // openDrawer={!openDrawer}  />, label: 'Patterns', onClick: () => setOpenDrawer(!openDrawer) }, 
    {/* {...icon} /><SettingsIcon /></>, label: 'Settings', onClick: () => alert('Settings!') }, */},

  { icon: <ProfileIcon />, label: 'Settings', onClick: () => alert('Settings!') },
]

return(
<Dock 
  items={items}
  panelHeight={64}
  baseItemSize={50}
  magnification={70}
/>
)
};

// export default DockPrimaryNav;