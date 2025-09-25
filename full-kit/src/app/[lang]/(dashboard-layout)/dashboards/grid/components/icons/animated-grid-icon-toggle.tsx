
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

const GridSwitch = () => {
  const [checked, setChecked] = useState(true);
  const handleToggle = () => {
    setChecked(!checked);
    console.log('checked', checked);
    localStorage.setItem('theme', !checked ? 'dark' : 'light');
    if (!checked) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  useEffect(() => {
    if (checked) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [checked]);
  // useEffect(() => {
  //   if (checked) {
  //     document.documentElement.classList.add('dark');
  //   } else {
  //     document.documentElement.classList.remove('dark');
  //   }
  // }, [checked]);
  return (
    <StyledWrapper>
      <label htmlFor="gridToggle" className="gridToggle gridToggleBtn" type="checkbox">
        <input type="checkbox" id="gridToggle" className="gridToggleInput" checked={checked} />
        <svg
          width="800px"
          height="800px"
          viewBox="0 0 512 512"
          fill="currentColor"
          stroke="none"
        >
          <mask id="grid-mask">
          <path fill="var(--ci-primary-color, #000000)"
            d="M47.547,63.547V448.453a16,16,0,0,0,16,16H448.453a16,16,0,0,0,16-16V63.547a16,16,0,0,0-16-16H63.547A16,16,0,0,0,47.547,63.547Zm288.6,16h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm-128.3-256.6h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm-128.3-256.6h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Z"
            className="ci-primary"/>
          </mask>
          <rect className="sunMoon" x={0} y={0} width={20} height={20} fill="var(--ci-primary-color, #000000)" mask="url(#grid-mask)" />
          <path
            className="ci-primary sunRay sunRay1"
            fill="var(--ci-primary-color, #000000)"
            d="M464.453,395V63.547a16,16,0,0,0-16-16H117l32,32h26.847v26.847l32,32V79.547h96.3v96.3H245.3l32,32h26.847V234.7l32,32V207.849h96.3v96.3H373.606l32,32h26.847V363Zm-128.3-219.149v-96.3h96.3v96.3Z"
           />
          <path
            className="ci-primary sunRay sunRay1"
            fill="var(--ci-primary-color, #000000)"
            d="M16,16.667V39.294L47.547,70.841V448.453a16,16,0,0,0,16,16H441.159l32.214,32.214H496V474.04L38.626,16.667ZM336.151,359.445l73.008,73.008H336.151Zm-128.3-128.3,73.008,73.008H207.849Zm0,105.008h96.3v96.3h-96.3Zm-128.3-233.31,73.008,73.008H79.547Zm0,105.008h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Z"
          />
          {/* <g>
            <circle className="sunRay sunRay1" cx={18} cy={10} r="1.5" />
            <circle className="sunRay sunRay2" cx={14} cy="16.928" r="1.5" />
            <circle className="sunRay sunRay3" cx={6} cy="16.928" r="1.5" />
            <circle className="sunRay sunRay4" cx={2} cy={10} r="1.5" />
            <circle className="sunRay sunRay5" cx={6} cy="3.1718" r="1.5" />
            <circle className="sunRay sunRay6" cx={14} cy="3.1718" r="1.5" />
          </g> */}
        </svg>
      </label>
    </StyledWrapper>
  );
}
{/* <svg width="800px"
height="800px"
viewBox="0 0 512 512"
xmlns="http://www.w3.org/2000/svg">
  <path fill="var(--ci-primary-color, #000000)"
d="M47.547,63.547V448.453a16,16,0,0,0,16,16H448.453a16,16,0,0,0,16-16V63.547a16,16,0,0,0-16-16H63.547A16,16,0,0,0,47.547,63.547Zm288.6,16h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm-128.3-256.6h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm-128.3-256.6h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Z"
className="ci-primary"/>
</svg>

<svg width="800px"
height="800px"
viewBox="0 0 512 512"
xmlns="http://www.w3.org/2000/svg">
  <path fill="var(--ci-primary-color, #000000)"
d="M464.453,395V63.547a16,16,0,0,0-16-16H117l32,32h26.847v26.847l32,32V79.547h96.3v96.3H245.3l32,32h26.847V234.7l32,32V207.849h96.3v96.3H373.606l32,32h26.847V363Zm-128.3-219.149v-96.3h96.3v96.3Z"
className="ci-primary"/>
  <path fill="var(--ci-primary-color, #000000)"
d="M16,16.667V39.294L47.547,70.841V448.453a16,16,0,0,0,16,16H441.159l32.214,32.214H496V474.04L38.626,16.667ZM336.151,359.445l73.008,73.008H336.151Zm-128.3-128.3,73.008,73.008H207.849Zm0,105.008h96.3v96.3h-96.3Zm-128.3-233.31,73.008,73.008H79.547Zm0,105.008h96.3v96.3h-96.3Zm0,128.3h96.3v96.3h-96.3Z"
className="ci-primary"/>
</svg> */}

{/* <svg xmlns="http://www.w3.org/2000/svg"
width="24"
height="24"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
stroke-width="2"
stroke-linecap="round"
stroke-linejoin="round"
className="grid3x3-icon grid-3x3">
<rect width="20"
height="20"
x="3"
y="3"
rx="2"/>
<path d="M3 9h18"/>
<path d="M3 15h18"/>
<path d="M9 3v18"/>
<path d="M15 3v18"/>
</svg> */}
const StyledWrapper = styled.div`
  /* a clone from joshwcomeau.com 
   * but this version runs on pure CSS
   */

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

  .gridToggleBtn svg .sunMoon {
    transform-origin: center center;
    transition: inherit;
    transform: scale(1);
  }

  .gridToggleBtn svg .sunRay {
    transform-origin: center center;
    transform: scale(0);
  }

  .gridToggleBtn svg mask > circle {
    transition: transform 0.64s cubic-bezier(0.41, 0.64, 0.32, 1.575);
    transform: translate(0px, 0px);
  }

  .gridToggleBtn svg .sunRay2 {
    animation-delay: 0.05s !important;
  }
  .gridToggleBtn svg .sunRay3 {
    animation-delay: 0.1s !important;
  }
  .gridToggleBtn svg .sunRay4 {
    animation-delay: 0.17s !important;
  }
  .gridToggleBtn svg .sunRay5 {
    animation-delay: 0.25s !important;
  }
  .gridToggleBtn svg .sunRay5 {
    animation-delay: 0.29s !important;
  }

  .gridToggleBtn .gridToggleInput:checked + svg {
    transform: rotate(90deg);
  }
  .gridToggleBtn .gridToggleInput:checked + svg mask > rect {
    transform: translate(16px, -3px);
  }
  .gridToggleBtn .gridToggleInput:checked + svg .sunMoon {
    transform: scale(0.55);
  }
  .gridToggleBtn .gridToggleInput:checked + svg .sunRay {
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

export default GridSwitch;
