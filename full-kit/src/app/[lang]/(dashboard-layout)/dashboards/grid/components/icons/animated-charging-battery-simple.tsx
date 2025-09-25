import React from "react";
import styled from "styled-components";

export function AnimatedChargingIcon({ className }: { className?: string }) {
  return (
    <StyledDiv>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="battery__charging battery__icon lucide lucide-battery-charging-icon lucide-battery-charging">
        <path
          className="battery__charging battery__bottom_edge"
          d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"
        />
        <path
          className="battery__charging battery__top_edge"
          d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"
        />
        <line
          className="battery__bar battery__charging_full_bar_3"
          x1="6"
          x2="6"
          y1="11"
          y2="13"
        />
        <line
          className="battery__bar battery__charging_full_bar_2"
          x1="10"
          x2="10"
          y1="11"
          y2="13"
        />
        <line
          className="battery__bar battery__charging_full_bar_1"
          x1="14"
          x2="14"
          y1="11"
          y2="13"
        />
        {/* <path
          className="battery__charging battery__lightning_bolt"
          d="m11 7-3 5h4l-3 5"
        /> */}
        <line
          className="battery__charging battery__top_pos"
          x1="22"
          x2="22"
          y1="11"
          y2="13"
        />
      </svg>
    </StyledDiv>
  )
}
export const StyledDiv = styled.div`
// Colors
#ffffff: #ffffff;
#fff: #fff;

// Misc
cubic-bezier(0.650, 0.000, 0.450, 1.000): cubic-bezier(0.650, 0.000, 0.450, 1.000);

body {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-x: auto;
}

.battery__icon {
  width: 26px;
  height: 32px;
  border-radius: 50%;
  display: block;
  stroke-width: 2;
  stroke: #ffffff;
  stroke-miterlimit: 10;
  box-shadow: inset 0px 0px 0px #ffffff;
  animation: fill-battery 10s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
}

.battery__charging {
  stroke-dasharray: 0;
  stroke-dashoffset: 0;
  stroke-width: 2.5;
  stroke-miterlimit: 10;
  stroke: #ffffff;
  fill: #000000E6;
  animation: stroke-battery 10s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}


.battery__bottom_edge {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 2;
  stroke-miterlimit: 10;
  stroke: #FFFFFF;
  fill: none;
  animation: stroke-battery-bottom-edge 10s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}


.battery__top_edge {
  stroke-dasharray: 0;
  stroke-dashoffset: 0;
  stroke-width: 2;
  stroke-miterlimit: 10;
  stroke: #FFFFFF;
  fill: none;
  animation: stroke-battery-top-edge 10s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.battery__top_pos {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 2.5;
  stroke-miterlimit: 10;
  stroke: #FFFFFF;
  fill: #000000E6;
  animation: stroke-battery-top-edge 10s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

// .battery__bar {
//   transform-origin: 50% 50%;
//   stroke-dasharray: 48;
//   stroke-dashoffset: 48;
//   stroke: 0;
//   stroke-miterlimit: 10;
//   stroke: #ffffff;
//   fill: #ffffff;
//   animation: stroke-battery-green 10s cubic-bezier(0.650, 0.000, 0.450, 1.000) 0s infinite normal;
// }

.battery__charging_full_bar_1 {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  stroke-width: 2.5;
  stroke-miterlimit: 10;
  stroke: #ffffff;
  fill: #ffffff;
  animation: stroke-battery-bars 8s cubic-bezier(0.650, 0.000, 0.450, 1.000) 4s infinite normal;
}

.battery__charging_full_bar_2 {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  stroke-width: 2.5;
  stroke-miterlimit: 10;
  stroke: #ffffff;
  fill: #ffdf20;
  animation: stroke-battery-bars 8s cubic-bezier(0.650, 0.000, 0.450, 1.000) 3s infinite normal;
}

.battery__charging_full_bar_3 {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
 stroke-width: 2.5;
  stroke-miterlimit: 10;
  stroke: #ffffff;
  fill: #ff2056;
  animation: stroke-battery-bars 8s cubic-bezier(0.650, 0.000, 0.450, 1.000) 2s infinite normal;
}



// .battery__lightning_bolt {
//   transform-origin: 50% 50%;
//   stroke-dasharray: 48;
//   stroke-dashoffset: 48;
//   stroke: 0;
//   stroke-miterlimit: 10;
//   stroke: #00bc7d;
//   stroke-width: 1;
//   fill:  #00bc7d;
//   animation: stroke-battery-green 8s cubic-bezier(0.650, 0.000, 0.450, 1.000) 6s infinite normal;
// }

@keyframes stroke-battery-top-edge {
  0% {
    stroke-dashoffset: 0;
    opacity:1;
    stroke: #ffffff;
          fill:none;
  }
     50% {
     opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
          fill:none;
  }
     80% {
      opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
              fill:none;
  }
               90% {
      opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
            fill:none;
  }
     100% {
     opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
              fill:none;
  }
}

@keyframes stroke-battery-bottom-edge {
  0% {
    stroke-dashoffset: 0;
    opacity:1;
    stroke: #ffffff;
          fill:none;
  }
     50% {
     opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
          fill:none;
  }
     80% {
      opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
            fill:none;
  }
         90% {
      opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
            fill:none;
  }
           100% {
      opacity:1;
    stroke-dashoffset: 0;
      stroke: #ffffff;
      fill:none;
  }
}

// @keyframes stroke-battery-green {
//   0%, 100% {
//     stroke-dashoffset: 0;
//     opacity: 0;
//     scale: 0;
//   }
//       25% {
//     stroke-dashoffset: 0;
//     opacity: 1;
//     scale: 1.2;
//   }
//           30% {
//     stroke-dashoffset: 0;
//     opacity: 1;
//     scale: 1;
//     rotate: 5deg;
//   }
//           35% {
//     stroke-dashoffset: 0;
//     opacity: 1;
//     scale: 1.2;
//         rotate: -10deg;
//   }
//           40% {
//     stroke-dashoffset: 0;
//     opacity: 1;
//     scale: .8;
//         rotate: 25deg;
//   }
//           45% {
//     stroke-dashoffset: 0;
//     opacity: 1;
//     scale: 1.2;
//         rotate: -355deg;
//   }
//       50% {
//     stroke-dashoffset: 0;
//     scale: 0.2;
//     opacity: 1.0;
//   }
//       75% {
//     stroke-dashoffset: 0;
//     opacity: 0;
//   }
// }

@keyframes stroke-battery-bars {
    0% {
    stroke-dashoffset: 0;
    opacity: 0;
    transform: translateX(100%);
    left: 0;
  }
    25% {
    stroke-dashoffset: 0;
    opacity: .5;
    transform: translateX(0%);
    left: 0;
  }
    50% {
    stroke-dashoffset: 0;
    opacity: 1;
    scale: 1;
    transform: translateX(0%);
  }
    75% {
    stroke-dashoffset: 0;
    opacity: 1;
    transform: translateX(0%);
  }
        90% {
    stroke-dashoffset: 0;
    opacity: 1;
    transform: translateX(0%);
  }
    100% {
    stroke-dashoffset: 0;
    opacity: 1;
      stroke: #ffffff;
  }
}

@keyframes scale-battery {
  0%, 100% {
    transform: none;
  }
  50% {
    transform: scale3d(1.1, 1.1, 1);
  }
}

@keyframes fill-battery {
  100% {
    box-shadow: inset 0px 0px 0px 30px #ffffff;
  }
}
`;