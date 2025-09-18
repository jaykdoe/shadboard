import styled from "styled-components";

export const AnimatedCircleX = ({ className, size="24px" }: { className?: string, size?: string }) => {
    return (
        <StyledDiv>
          <span className="scale-x">
          <svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`circle-x lucide lucide-circle-x-icon lucide-circle-x ${className}`}>
            <circle className="x__circle"cx="12" cy="12" r="10"/>
            <path className="x__line" d="m15 9-6 6"/>
            <path className="x__x" d="m9 9 6 6"/>
            </svg>
            </span>
          </StyledDiv>
    )
}
export const StyledDiv = styled.div`
// Colors
#10b981: #10b981;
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

.circle-x {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: block;
  stroke-width: 2;
  stroke: #ff2056;
  stroke-miterlimit: 10;
  box-shadow: inset 0px 0px 0px #ff2056;
  animation: fill-x .4s ease-in-out .4s forwards, scale .3s ease-in-out 1.2s both;
}

.x__circle {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 2;
  stroke-miterlimit: 10;
  stroke: #ff2056;
  fill: none;
  animation: stroke-x .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.x__line {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke-x .3s cubic-bezier(0.650, 0.000, 0.450, 1.000) .8s forwards;
}

.x__x {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke-x .3s cubic-bezier(0.650, 0.000, 0.450, 1.000) 1s forwards;
}

.scale-x {
  animation: scale-x 3s ease-in-out .6s both;
}

@keyframes stroke-x {
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes scale-x {
  0%, 100% {
    transform: none;
  }
  50% {
    transform: scale(1.1, 1.1, 1.1);
  }
}

@keyframes fill-x {
  100% {
    box-shadow: inset 0px 0px 0px 30px #000000;
  }
}
`;