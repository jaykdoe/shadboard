import styled from "styled-components";

export const AnimatedCircleCheckmark = ({ className }: { className?: string }) => {
    return (
        <StyledDiv>
          <svg
          className={`checkmark transition-all delay-900 ease-in ${className}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 52 52">
            <circle
            className="checkmark__circle transition-all delay-900 ease-in" cx="26" cy="26" r="25" fill="none"
            />
            <path
            className="checkmark__check transition-all delay-900 ease-in"
            fill="none"
            d="M14.1 27.2l7.1 7.2 16.7-16.8"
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

.checkmark {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: block;
  stroke-width: 6;
  stroke: #10b981;
  stroke-miterlimit: 10;
  box-shadow: inset 0px 0px 0px #10b981;
  animation: fill-checkmark .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
}

.checkmark__circle {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 3;
  stroke-miterlimit: 10;
  stroke: #10b981;
  fill: #000000E6;
  animation: stroke-checkmark .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.checkmark__check {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke-checkmark .3s cubic-bezier(0.650, 0.000, 0.450, 1.000) .8s forwards;
}

@keyframes stroke-checkmark {
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes scale-checkmark {
  0%, 100% {
    transform: none;
  }
  50% {
    transform: scale3d(1.1, 1.1, 1);
  }
}

@keyframes fill-checkmark {
  100% {
    box-shadow: inset 0px 0px 0px 30px #10b981;
  }
}
`;