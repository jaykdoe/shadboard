import { useEffect, useState } from "react";
import patterns from "@/components/backgrounds/patterns/pattern-library";
import type { ColorCode } from "@/app/redux/slice/pattern.slice";
import { useTheme } from "next-themes";

interface PatternProps {
  patternUrl: string;
  patternSize: number;
  blendMode: string;
  opacity: number;
  color: string;
  bgStyle: string;
  gradientColors: ColorCode[];
  gradientType: string;
}
const PatternBackground: React.FC<PatternProps> = ({
  patternUrl="",
  patternSize=100,
  blendMode="normal",
  opacity=50,
  color="#000000",
  bgStyle="solid",
  // gradientColor1="#04FBDE",
  // gradientColor2="#E8EC09",
  // gradientColor3="#F5009B",
  gradientColors=["04FBDE", "E8EC09", "F5009B"],
  gradientType="linear",
}) => {
    function getTheme() {
   const currentTheme = localStorage.getItem("theme");
   console.log('currentTheme:', currentTheme);
    if (currentTheme === 'dark') {
      return 'dark';
    } else {
      return 'light';
    }
  }
  
  // Set initial color and gradientColors based on theme
  const initialColor = getTheme() === "dark" ? "#000000" : "#ffffff";
  console.log('initialColor:', initialColor);
  const initialGradientColors =
    getTheme() === "dark"
      ? [{ value: "#232323" }, { value: "#444444" }, { value: "#232323" }]
      : [{ value: "#e0e0e0" }, { value: "#ffffff" }, { value: "#e0e0e0" }];
  const [pattern, setPattern] = useState<{ id: number; title: string; class: string; format: string; filename: string; src: string | null | undefined } | null>(null);
  const [patternSrc, setPatternSrc] = useState<string | null | undefined>(pattern?.src);
  const [patternSizeState, setPatternSize] = useState(patternSize);
  const [blendModeState, setBlendMode] = useState(blendMode);
  const [opacityState, setOpacity] = useState(opacity);
  const [colorState, setColor] = useState(initialColor);
  // const gradientColor1 = gradientColors?.[0];
  // const gradientColor2 = gradientColors?.[1];
  // const gradientColor3 = gradientColors?.[2];
  const [bgStyleState, setBgStyle] = useState(bgStyle);
  const [gradientColorsState, setGradientColors] = useState(gradientColors);
  const [gradientTypeState, setGradientType] = useState(gradientType);

  useEffect(() => {
    if (patternUrl) {
      const selectedPattern = patterns.find((pattern) => pattern.src === patternUrl);
      setPatternSrc(selectedPattern?.src ?? null);
    } else {
      const randomPattern = patterns[Math.floor(Math.random() * 487)];
      setPattern(randomPattern);
    }
  }, [patternUrl]);

  useEffect(() => {
    const storedPatternState = window?.localStorage?.getItem('PatternState.selectedPattern.src') || '';
    if (storedPatternState !== patternSrc) {
      populateStorage();
    } else {
      setStyles();
    }
  }, []);

  const populateStorage = () => {
    localStorage.setItem('bgPattern', patternUrl);
    localStorage.setItem('bgPatternBlendMode', blendMode);
    localStorage.setItem('bgPatternColor', initialColor);
    localStorage.setItem("bgPatternSize", patternSize?.toString());
    localStorage.setItem("bgPatternOpacity", opacity?.toString());
    localStorage.setItem("bgStyle", bgStyle);
    localStorage.setItem("gradientColors", JSON.stringify(gradientColors));
    localStorage.setItem("gradientType", gradientType);
  
    setStyles();
  };
  
  const setStyles = () => {
    const currentPattern = localStorage.getItem("bgPattern");
    const currentPatternBlendMode = localStorage.getItem("bgPatternBlendMode");
    const currentPatternColor = localStorage.getItem("bgPatternColor");
    const currentPatternSize = localStorage.getItem("bgPatternSize");
    const currentPatternOpacity = localStorage.getItem("bgPatternOpacity");
    const currentBgStyle = localStorage.getItem("bgStyle");
    const currentGradientColors = localStorage.getItem("gradientColors");
    const currentGradientType = localStorage.getItem("gradientType");
  
    setPatternSrc(currentPattern);
    setBlendMode(currentPatternBlendMode!);
    setColor(currentPatternColor!);
    setPatternSize(parseInt(currentPatternSize!, 10));
    setOpacity(parseInt(currentPatternOpacity!, 10));
  };

  return (
    <div
      style={{

        backgroundImage: 
        bgStyle === 'gradient'
          ? gradientType === 'linear'
            ? `linear-gradient(to right, ${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
            : gradientType === 'radial'
            ? `radial-gradient(${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
            : gradientType === 'conic'
            ? `conic-gradient(${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
            : ''
          : patternUrl ? `url(${patternSrc})` : `url(${patternSrc})`,
        fill: color ? `${color}` : `${colorState}`,
        backgroundSize: patternSize ? `${patternSize}%` : `${patternSizeState}%`,
        backgroundBlendMode: blendMode ? `${blendMode}` : `${blendModeState}`,
        backgroundColor:
        bgStyle === 'gradient'
          ? gradientType === 'linear'
            ? `linear-gradient(to right, ${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
            : gradientType === 'radial'
            ? `radial-gradient(${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
            : gradientType === 'conic'
            ? `conic-gradient(${gradientColors[0]}, ${gradientColors[1]}, ${gradientColors[2]})`
            : ''
          : bgStyle === 'solid'
          ? color ?? colorState
          : bgStyle === 'transparent'
          ? 'transparent'
          : colorState,
        // backgroundColor: 'transparent',
        backgroundRepeat: bgStyle ? 'cover' : 'repeat',
        height: '100vh',
        width: '100vw',
        opacity: opacity ? `${opacity/100}` : `${opacityState}`,
      }}
    />
  );
};
export default PatternBackground;

// /*************  ✨ Codeium Command 🌟  *************/
// const PatternBackground: React.FC<Props> = ({
//   patternUrl,
//   patternSize,
//   blendMode,
//   opacity,
//   color,
//   bgStyle,
//   gradientColors,
//   gradientType
// }) => {
// import React, { useState, useEffect } from 'react';
// import patterns from "@/components/backgrounds/patterns/pattern-library";
// import { current } from '@reduxjs/toolkit';


// interface Props {
//   patternId: number | null;
//   patternSize: number;
//   blendMode: string;
//   opacity?: number;
//   color?: string;
//   bgStyle?: string;
//   gradientColors?: string[];
//   gradientType?: string;
// }

// // const PatternBackground: React.FC<Props> = ({ patternId, patternSize, blendMode, opacity, color }: Props) => {
//   function PatternBackground({
//     patternUrl,
//     patternSize,
//     blendMode,
//     opacity,
//     color,
//     bgStyle,
//     gradientColors,
//     gradientType
//   }: {
//     patternUrl?: (value: string | null | undefined) => void;
//     patternSize?: (value: number | null | undefined) => void;
//     blendMode?:  (value: string | null | undefined) => void;
//     opacity?:  (value: number | null | undefined) => void;
//     color?:  (value: string | null | undefined) => void;
//     bgStyle?:  (value: string | null | undefined) => void;
//     gradientColors?: string[] | null | undefined;
//     gradientType?:  (value: string | null | undefined) => void;
//   }) {
//   // const [ storedPattern, setStoredPattern ] = useState("");
//     console.log('patternUrl:', patternUrl);
//   const [pattern, setPattern] = useState<{ id: number; title: string; class: string; format: string; filename: string; src: string | null | undefined } | null>(null);
//   const [patternSrc, setPatternSrc] = useState<string | null | undefined>(pattern?.src);
//   const [patternSizeState, setPatternSize] = useState(patternSize);
//   const [blendModeState, setBlendMode] = useState(blendMode);
//   const [opacityState, setOpacity] = useState(opacity);
//   const [colorState, setColor] = useState(color);
//   const gradientColor1 = gradientColors?.[0];
//   const gradientColor2 = gradientColors?.[1];
//   const gradientColor3 = gradientColors?.[2];
//   // if (typeof window !== 'undefined') {
//   const storedPattern = window?.localStorage?.getItem('bgPattern') || '';
//   // } else { const storedPattern = "" }
  
//   // const [patternSize, setPatternSize] = useState(100);
//   // const [blendMode, setBlendMode] = useState('normal');

//   useEffect(() => {
//     if (patternUrl) {
//       const selectedPattern = patterns.find((pattern) => pattern.src === patternUrl);
//       setPatternSrc(selectedPattern?.src ?? null);
//     } else {
//       const randomPattern = patterns[Math.floor(Math.random() * 487)];
//       setPattern(randomPattern);
//     }
//   }, [patternUrl]);
//   if (!localStorage.getItem('bgPattern') || storedPattern !== patternSrc) {
//     populateStorage();
//   } else {
//     setStyles();
//   }

//   useEffect(() => {
//     const storedPattern = window?.localStorage?.getItem('bgPattern') || '';
//     if (storedPattern !== patternSrc) {
//       populateStorage();
//     } else {
//       setStyles();
//     }
//   }, []);

//   const populateStorage = () => {
//   function populateStorage() {
//     localStorage.setItem('bgPattern', patternSrc);
//     localStorage.setItem('bgPatternBlendMode', blendMode);
//     localStorage.setItem('bgPatternColor', color);
//     localStorage.setItem("bgPatternSize", patternSize?.toString());
//     localStorage.setItem("bgPatternOpacity", opacity?.toString());
//     localStorage.setItem("bgStyle", bgStyle);
//     localStorage.setItem("gradientColors", JSON.stringify(gradientColors));
//     localStorage.setItem("gradientType", gradientType);
  
//     setStyles();
//   };
//   }
  
//   const setStyles = () => {
//   function setStyles() {
//     const currentPattern = localStorage.getItem("bgPattern");
//     const currentPatternBlendMode = localStorage.getItem("bgPatternBlendMode");
//     const currentPatternColor = localStorage.getItem("bgPatternColor");
//     const currentPatternSize = localStorage.getItem("bgPatternSize");
//     const currentPatternOpacity = localStorage.getItem("bgPatternOpacity");
//     const currentBgStyle = localStorage.getItem("bgStyle");
//     const currentGradientColors = localStorage.getItem("gradientColors");
//     const currentGradientType = localStorage.getItem("gradientType");
  
//     setPatternSrc(currentPattern);
//     setBlendMode(currentPatternBlendMode);
//     setColor(currentPatternColor);
//     setPatternSize(parseInt(currentPatternSize, 10));
//     setOpacity(parseInt(currentPatternOpacity, 10));
//   };
//     // if (currentPattern) {
//     //   setPatternSrc(currentPattern);
//     // }
  
//     // if (currentPatternBlendMode) {
//     //   setBlendMode(currentPatternBlendMode);
//     // }
  
//     // if (currentPatternColor !== colorState) {
//     //   localStorage.setItem('bgPatternColor', colorState);
//     // }
  
//     // if (currentPatternSize) {
//     //   setPatternSize(parseInt(currentPatternSize, 10));
//     // }
  
//     // if (currentPattern) {
//     //   setPatternSrc(currentPattern);
//     // }
  
//     // if (currentPatternBlendMode) {
//     //   setBlendMode(currentPatternBlendMode);
//     // }
  
//     // if (currentPatternColor) {
//     //   setColor(currentPatternColor);
//     // }
  
//     // if (currentPatternSize) {
//     //   setPatternSize(parseInt(currentPatternSize, 10));
//     // }
  
//     // if (currentPatternOpacity) {
//     //   setOpacity(parseInt(currentPatternOpacity, 10));
//     // }
//   }


//   useEffect(() => {
//     if (storedPattern !== null) {
//       setPatternSrc(storedPattern);
//     }
//   }, []);

//   useEffect(() => {
//     if (patternUrl) {
//       // const patterns = AllPatterns();
//       const selectedPattern = patterns.find((pattern) => pattern.src === patternUrl);
//       setPatternSrc(selectedPattern?.src ?? null);
//       localStorage.setItem("bgPattern", patternSrc || '');
//       console.log('pattern.src:', selectedPattern?.src);
//     } else {
//       // const patterns = AllPatterns();
//       const randomPattern = patterns[Math.floor(Math.random() * 487)];
//       setPattern(randomPattern);
//       console.log('pattern.src:', randomPattern.src);
//     }
//   }, [patternUrl]);

 
  
//   // useEffect(() => {
//   //   if (patternId) {
//   //     const patterns = AllPatterns();
//   //     const selectedPattern = patterns.find((pattern: { id: number; name: string; format: string; url: string }) => pattern.id === patternId);
//   //     setPattern(selectedPattern ?? null);
//   //   } else {
//   //     const patterns = AllPatterns();
//   //     const randomPattern = patterns[Math.floor(Math.random() * 487)];
//   //     setPattern(randomPattern);
//   //   }
//   // }, [patternId]);

//   // useEffect(() => {
//   //   const patterns = AllPatterns();
//   //   const randomPattern = patterns[Math.floor(Math.random() * 487)];
//   //   console.log("randomNumber: ", randomPattern)
//   //   setPattern(randomPattern);
//   // }, []);

//   return (
//     <div
//       style={{
//         backgroundImage: bgStyle ? `bg-${gradientType} from-[${gradientColor1}] via-[${gradientColor2}] to-[${gradientColor3}] to-50%` : patternUrl ? `url(${patternSrc})` : `url(${pattern?.src})`,
//         backgroundSize: patternSize ? `${patternSize}%` : `${patternSizeState}%`,
//         backgroundBlendMode: blendMode ? `${blendMode}` : `${blendModeState}`,
//         backgroundColor: color ? `${color}` : `${colorState}`,
//         backgroundRepeat: bgStyle ? 'cover' : 'repeat',
//         height: '100vh',
//         width: '100vw',
//         opacity: opacity ? `${opacity}` : `${opacityState}`,
//       }}
//     />
//   );
// };

// export default PatternBackground;