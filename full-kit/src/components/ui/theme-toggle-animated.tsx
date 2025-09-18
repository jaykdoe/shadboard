import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

interface ThemeToggleProps extends React.SVGAttributes<SVGSVGElement> {
  width?: number;
  height?: number;
  strokeWidth?: number;
  moonStroke?: string;
  moonFill?: string;
  sunStroke?: string;
  sunFill?: string;
}

const ThemeToggle = ({width=28, height=28,  strokeWidth=1, moonStroke="#ffdf20", moonFill="#ffdf2069", sunStroke="#ffdf20", sunFill="#ff6900"}: ThemeToggleProps) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isChecked, setIsChecked] = useState(false);

  // const handleToggle = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleToggle = useCallback(() => {
    setIsChecked(!isChecked);
    console.log("isChecked: ", isChecked); // Debugging line
    setTheme(theme === 'light' ? 'dark' : 'light');
    console.log("theme toggled to: ", theme); // Debugging line
  });

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleToggle();
    }
  };
  
  useEffect(() => {
    const themeToggleElement = document.getElementById("themeToggle");
    if (themeToggleElement) {
      themeToggleElement.onclick = (event) => handleToggle;
      // themeToggleElement.onkeydown = (event) => event.key === 'Enter' && handleKeyDown;
    } else {
      console.error("themeToggle element not found!");
    }
  }, [handleToggle]);

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.setAttribute('class', theme);
    } catch (error) {
      console.error("Error setting theme", error);
    }
  }, [theme]);

   
  const toggleTheme = () => {
    //@ts-ignore
    if (!document.startViewTransition) handleToggle();
 
    //@ts-ignore
    document.startViewTransition(handleToggle);
  };

  return (
    
    <StyledWrapper style={{width: `${width}px`, height: `${height}px`}} className={theme === 'light' ? `light-mode w-[${width}px] h-[${height}px]` : `dark-mode w-[${width}px] h-[${height}px]` }>
    <div className="align-middle ">
      <label htmlFor="themeToggle" id="themeToggle-label" className="w-0 h-0 themeToggle st-sunMoonThemeToggleBtn" tabIndex={0} onKeyDown={handleKeyDown}>
        <input type="checkbox" id="themeToggle" className="themeToggleInput" onChange={toggleTheme} checked={isChecked} />
        <svg width={24} height={24} viewBox="0 0 20 20" fill="currentColor" className="theme-toggle-icon" strokeWidth={strokeWidth} stroke={moonStroke} >
          <mask id="moon-mask">
            <rect x={0} y={0} width={20} height={20} fill="white" />
            <circle cx={11} cy={3} r={8} fill="black" />
          </mask>
          <circle className="sunMoon" cx={10} cy={10} r={8} fill={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} mask="url(#moon-mask)" />
          <g>
            <circle className="sunRay sunRay1" cx={18} cy={10} r="1.5" fill={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} />
            <circle className="sunRay sunRay2" cx={14} cy="16.928" r="1.5" fill ={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} />
            <circle className="sunRay sunRay3" cx={6} cy="16.928" r="1.5" fill={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} />
            <circle className="sunRay sunRay4" cx={2} cy={10} r="1.5" fill={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} />
            <circle className="sunRay sunRay5" cx={6} cy="3.1718" r="1.5" fill={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} />
            <circle className="sunRay sunRay6" cx={14} cy="3.1718" r="1.5" fill={theme === 'dark' ? moonFill : sunFill} stroke={theme === 'dark' ? moonStroke : sunStroke} />
          </g>
        </svg>
      </label>
      </div>
    </StyledWrapper>
    
  );
}

const StyledWrapper = styled.div`
  /* a clone from joshwcomeau.com 
   * but this version runs on pure CSS
   */

  #themeToggle {
    color: #bbb;
display: flex;
  }

  .theme-toggle-icon {
width: 3em;
height: 3em;
  }

  .st-sunMoonThemeToggleBtn {
    position: relative;
    cursor: pointer;
  }

  .st-sunMoonThemeToggleBtn .themeToggleInput {
    opacity: 0;
    width: 100%;
    aspect-ratio: 1;
  }

  .st-sunMoonThemeToggleBtn svg {
    position: absolute;
    left: 0;
    width: 100%;
    height: 100%;
    transition: transform 0.4s ease;
    transform: rotate(40deg);
  }

  .st-sunMoonThemeToggleBtn svg .sunMoon {
    transform-origin: center center;
    transition: inherit;
    transform: scale(1);
  }

  .st-sunMoonThemeToggleBtn svg .sunRay {
    transform-origin: center center;
    transform: scale(0);
  }

  .st-sunMoonThemeToggleBtn svg mask > circle {
    transition: transform 0.64s cubic-bezier(0.41, 0.64, 0.32, 1.575);
    transform: translate(0px, 0px);
  }

  .st-sunMoonThemeToggleBtn svg .sunRay2 {
    animation-delay: 0.05s !important;
  }
  .st-sunMoonThemeToggleBtn svg .sunRay3 {
    animation-delay: 0.1s !important;
  }
  .st-sunMoonThemeToggleBtn svg .sunRay4 {
    animation-delay: 0.17s !important;
  }
  .st-sunMoonThemeToggleBtn svg .sunRay5 {
    animation-delay: 0.25s !important;
  }
  .st-sunMoonThemeToggleBtn svg .sunRay5 {
    animation-delay: 0.29s !important;
  }

  .st-sunMoonThemeToggleBtn .themeToggleInput:checked + svg {
    transform: rotate(90deg);
  }
  .st-sunMoonThemeToggleBtn .themeToggleInput:checked + svg mask > circle {
    transform: translate(16px, -3px);
  }
  .st-sunMoonThemeToggleBtn .themeToggleInput:checked + svg .sunMoon {
    transform: scale(0.55);
  }
  .st-sunMoonThemeToggleBtn .themeToggleInput:checked + svg .sunRay {
    animation: showRay1832 0.4s ease 0s 1 forwards;
  }

  @keyframes showRay1832 {
    0% {
      transform: scale(0);
    }
    100% {
      transform: scale(1);
    }
  }`;


export default ThemeToggle;
