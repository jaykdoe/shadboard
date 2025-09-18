import styled from "styled-components";

export const AnimatedCopy = ({ className }: { className?: string }) => {
    return (
        <StyledDiv>
          <svg
            className={`copy-icon bg-transparent ${className} lucide lucide-copy-icon lucide-copy`}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
          <rect
            className="copy__rect"
            width="14"
            height="14"
            x="8"
            y="8"
            rx="2"
            ry="2"
            />
          <path
            className="copy__path"
            d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
          />
          </svg>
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

.copy-icon{
  width: 24px;
  height: 24px;
  border-radius: 0%;
  display: block;
  stroke-width: 2;
  stroke: currentColor;
  fill: none;
  stroke-miterlimit: 10;
  box-shadow: inset 10px 10px 10px transparent;
  animation: fill-copy .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
}

.copy__rect {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 2;
  stroke-miterlimit: 10;
  stroke: currentColor;
  fill: none;
  animation: stroke-copy.6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.copy__path {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke-copy .3s cubic-bezier(0.650, 0.000, 0.450, 1.000) .8s forwards;
}

@keyframes stroke-copy {
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes scale-copy {
  0%, 100% {
    transform: none;
  }
  50% {
    transform: scale3d(1.1, 1.1, 1);
  }
}

@keyframes fill-copy {
  100% {
    box-shadow: inset 0px 0px 0px 30px transparent;
  }
}
`;