"use client";

import React, { useState } from "react";
import { motion, useAnimation } from "motion/react";
import type { Variants } from "motion/react";
import styled from "styled-components";
interface CheckProps extends React.SVGAttributes<SVGSVGElement> {
  width?: number;
  height?: number;
  strokeWidth?: number;
  stroke?: string;
  fill?: string;
  checked: boolean;
  onClick: () => void;
}

const checkVariants: Variants = {
  normal: {
    pathLength: [1, 0.8, 1],
    opacity: [1, 0.8, 1],
    rotateY: [0, 180, 360],
    transition: {
      duration: 0.8,
      delay: 0.5,
      ease: "easeInOut",
    },
  },
  animate: {
    pathLength: [1, 0.8, 1],
    opacity: [1, 0.8, 1],
    rotateY: [0, 180, 360],
    transition: {
      duration: 0.8,
      delay: 0.5,
      ease: "easeInOut",
    },
  },
};

const GridIcon = ({
  width = 28,
  height = 28,
  strokeWidth = 2,
  stroke = "#ffffff",
  fill = "none",
  checked = false,
  onClick = () => {},
  ...props
}: CheckProps) => {
  const controls = useAnimation();
const [isChecked, setIsChecked] = useState(false);
  const handleToggle = () => {
    setIsChecked(!isChecked);
  };
  const checkVariants: Variants = {
    normal: {
      pathLength: [1, 0.8, 1],
      opacity: [1, 0.8, 1],
      rotateY: [0, 180, 360],
      transition: {
        duration: 0.8,
        delay: 0.5,
        ease: "easeInOut",
      },
    },
    animate: {
      pathLength: [1, 0.8, 1],
      opacity: [1, 0.8, 1],
      rotateY: [0, 180, 360],
      transition: {
        duration: 0.8,
        delay: 0.5,
        ease: "easeInOut",
      },
    },
  };
  const handleHoverStart = () => {
    controls.start("animate");
  };

  const handleHoverEnd = () => {
    controls.start("normal");
  };

  return (
    <StyledWrapper>
    <div
      style={{
        cursor: "pointer",
        userSelect: "none",
        padding: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
      onClick={handleToggle}
    >
      <input type="checkbox" id="gridToggle gridToggleBtn" className="gridCheckbox gridToggleInput" defaultChecked />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 512 512"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {isChecked ? (
          <><motion.path
              // fill="var(--ci-primary-color, #000000)"
              strokeWidth={10}
              stroke="#ff205669"
              fill="#ff205669"
              d="M464.453,395V63.547a16,16,0,0,0-16-16H117l32,32h26.847v26.847l32,32V79.547h96.3v96.3H245.3l32,32h26.847V234.7l32,32V207.849h96.3v96.3H373.606l32,32h26.847V363Zm-128.3-219.149v-96.3h96.3v96.3Z"
              variants={checkVariants}
              initial="animate"
              animate={["animate", "normal"]}
              style={{ transformOrigin: "center" }}
            />
            <motion.path
                strokeWidth={10}
                stroke="#ff205669"
                fill="#ff205669"
                // fill="var(--ci-primary-color, #000000)"
                d="M16,16.667V39.294L47.547,70.841V448.453a16,16,0,0,0,16,16H441.159l32.214,32.214H496V474.04L38.626,16.667ZM336.151,359.445l73.008,73.008H336.151Zm-128.3-128.3,73.008,73.008H207.849Zm0,105.008h96.3v96.3h-96.3Zm-128.3-233.31,73.008,73.008H79.547Zm0,105.008h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Z"
                variants={checkVariants}
                initial="animate"
                animate={["animate", "normal"]}
                style={{ transformOrigin: "center" }}
              />
            </>
        ) : (
        <motion.path
          strokeWidth={10}
          stroke="#00d49269"
          fill="#00d49269"
          d="M47.547,63.547V448.453a16,16,0,0,0,16,16H448.453a16,16,0,0,0,16-16V63.547a16,16,0,0,0-16-16H63.547A16,16,0,0,0,47.547,63.547Zm288.6,16h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm-128.3-256.6h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm-128.3-256.6h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Z"
          variants={checkVariants}
          initial="animate"
          animate={["animate", "normal"]}
          style={{ transformOrigin: "center" }}
        />)}
      </svg>
    </div>
    </StyledWrapper>
  );
};

export { GridIcon };

const StyledWrapper = styled.div`
  /* a clone from joshwcomeau.com 
   * but this version runs on pure CSS
   */

.gridCheckbox {
  display: none;
  width: 0;
  height: 0;
  }

  .gridToggle {
    color: #bbb;
    width: 3em;
  }

  .gridToggleBtn {
    position: relative;
    cursor: pointer;
  }

  .gridToggleBtn .gridToggleInput {
    opacity: 0;
    width: 100%;
    aspect-ratio: 1;
  }

  .gridToggleBtn svg {
    position: absolute;
    left: 0;
    width: 100%;
    height: 100%;
    transition: transform 0.4s ease;
    transform: rotate(-90deg);
  }
`;