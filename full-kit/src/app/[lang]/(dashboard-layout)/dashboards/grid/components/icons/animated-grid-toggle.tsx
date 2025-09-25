import React, { useState } from "react";
import styled, from "styled-components";

import { motion, useAnimation } from "framer-motion";
import { Variants } from "framer-motion";

interface CheckProps extends React.SVGAttributes<SVGSVGElement> {
  width?: number;
  height?: number;
  onChange?: () => void;
  onClick?: () => void;
  checked?: boolean;
}

export const AnimatedGridToggle = ({
  width = 28,
  height = 28,
  onChange = () => {},
  onClick = () => {},
  checked = true,
}: CheckProps) => {

  const [isChecked, setIsChecked] = useState(false);
const handleToggle = () => {
  setIsChecked(!isChecked);
};

  const checkVariants: Variants = {
    normal: {
      pathLength: [1, 0.8, 1],
      opacity: [1, 0.8, 1],
      strokeWidth: [1, 1, 2],
      transition: {
        duration: 0.8,
        delay: 0.5,
        ease: "easeInOut", 
      },
    },
    animate: {
      pathLength: [0, 0.8, 1],
      opacity: [1, 0.8, 1],
      strokeWidth: [1, 1, 2],
      fill: ["#ffffff", "#10b981", "#10b981"],
      transition: {
        duration: 1,
        ease: "easeInOut",
      }
      }
  };
  const controls = useAnimation();
  const handleClick = () => {
    setIsChecked(!isChecked);
    controls.start(isChecked ? "normal" : "animate");
  };
    return (
        <StyledDiv>
          <motion.div
            variants={checkVariants}
            initial="normnal"
            animate={controls}
            whileTap="animate"
            width={width}
            height={height}
          className="gridToggleBtn transition-all duration-1000 delay-0 ease-in-out" onClick={handleClick}>
          <input type="checkbox" id="gridToggle" className="gridToggleInput gridToggle gridToggleBtn" checked={checked} onChange={onChange} />
          <motion.svg
          variants={{
            normal: { pathLength: 0 },
            animate: { pathLength: 1 }
          }}
          width="24px"
          height="24px"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="grid__icon"
          >
            {isChecked ? (
            <>  <motion.path
            d="
            M12 5.5
            V6.5
            M12 8.5
            V9.5
            M12 11.5
            V12
            M12 12
            V12.5
            M12 12
            H12.5
            M12 12
            H11.5
            M12 14.5
            V15.5
            M12 17.5
            V18.5
            M18.5 12
            H17.5
            M15.5 12
            H14.5
            M9.5 12
            H8.5
            M6.5 12
            H5.5

            Z"
            stroke="#464455"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="grid__icon_1"
            />
            <circle r="8" cx="12" cy="12" fill="#10b981" stroke="#10b981" strokeWidth={2} className="grid__icon_4" />
          <motion.path
          d=" M12 12
          M5 20
          H19
          C19.5523 20 20 19.5523 20 19
          V5
          C20 4.44772 19.5523 4 19 4
          H5
          C4.44772 4 4 4.44772 4 5
          V19
          C4 19.5523 4.44772 20 5 20
          Z"
          stroke="#464455"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="grid__icon_2"
          />
          </>
          ) : (
          <>
          <motion.path
            d=" M12 12
          M5 20
          H19
          C19.5523 20 20 19.5523 20 19
          V5
          C20 4.44772 19.5523 4 19 4
          H5
          C4.44772 4 4 4.44772 4 5
          V19
          C4 19.5523 4.44772 20 5 20
          Z"
            stroke="#ffffff"
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="grid__icon_3" />
            {/* <motion.path
            d="20H19C19.5523 20 20 19.5523 20 19V5C20 4.44772 19.5523 4 19 4H5C4.44772 4 4 4.44772 4 5V19C4 19.5523 4.44772 20 5 20Z"
            stroke="#464455"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="grid__icon_2" /> */}
          </>
        )}
          </motion.svg>
          </motion.div>
        </StyledDiv>
    )
}

export const StyledDiv = styled.div`
// Colors
#10b981: #10b981;
#fff: #fff;

// Misc
cubic-bezier(0.650, 0.000, 0.450, 1.000): cubic-bezier(0.650, 0.000, 0.450, 1.000);

  .gridToggleBtn .gridToggleInput {
    opacity: 1;
    width: 0px;
    height: 0px;
    aspect-ratio: 1;
  }

  #gridToggle {
    opacity: 0;
    width: 0px;
    height: 0px;
    aspect-ratio: 1;
  }

.grid__icon {
  width: 24px;
  height: 24px;
  border-radius: 0%;
  display: block;
  stroke-width: 1;
  stroke: currentColor;
  fill: none;
  stroke-miterlimit: 10;
  box-shadow: inset 10px 10px 10px transparent;
  animation: fill-copy .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
}

.grid__icon_1 {
  stroke-width: 1;
  stroke-miterlimit: 10;
  stroke: #10b981;
  fill: none;
  animation: fill-copy .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.grid__icon_2 {
    stroke-width: 1;
  stroke-miterlimit: 10;
  stroke: #10b981;
  stroke-width: 1;
  animation: scale-copy .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.grid__icon_3 {
    stroke-width: 1;
  stroke-miterlimit: 10;
  stroke: #00a6f4;
  stroke-width: 1;
  animation: scale-copy2 .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.grid__icon_4 {
opacity: 0;
    stroke-width: 1;
  stroke-miterlimit: 10;
  stroke: #00a6f4;
  stroke-width: 1;
  animation: scale-copy3 .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

@keyframes stroke-copy {
  100% {
    stroke-dashoffset: 0;
  }
}
  @keyframes scale-copy3 {
  0% {
    transform-origin: center;
    transform: rotate(0deg);
    fill: #10b98133;
    scale: .1;
  }
  50% {
  transform-origin: center;
    rotate: -180deg;
   fill: #10b981;
    scale: 1.5;
    opacity: 1;
  }
  100% {
  transform-origin: center;
    rotate: 180deg;
    fill: #10b98133;
    scale: 1;
  }
}

@keyframes scale-copy2 {
  0% {
    transform-origin: center;
    transform: rotate(0deg);
    fill: #00a6f433;
    scale: .1;
    opacity: 0;
  }
  50% {
  transform-origin: center;
    rotate: -180deg;
    fill: #00a6f4;
    scale: 1.5;
    opacity: 1;
  }
  100% {
  transform-origin: center;
    rotate: 180deg;
    fill: #00a6f433;
    scale: 1;
    opacity: 1;
  }
}

@keyframes scale-copy {
  0% {
    transform-origin: center;
    transform: rotate(0deg);
    opacity: 1;
    scale: .1;
  }
  50% {
  transform-origin: center;
    rotate: -180deg;
    opacity: 0;
    scale: 1.5;
  }
  100% {
  transform-origin: center;
    rotate: 180deg;
    opacity: 1;
    scale: 1;
  }
}

@keyframes fill-copy {
  0% {
    transform-origin: center;
    transform: rotate(0deg);
    fill: #10b98133;
    scale: .1;
  }
  50% {
  transform-origin: center;
    rotate: -180deg;
    fill: #10b98133;
    scale: 1.5;
  }
  100% {
  transform-origin: center;
    rotate: 180deg;
    fill: #10b98133;
    scale: 1;
  }
}
`;