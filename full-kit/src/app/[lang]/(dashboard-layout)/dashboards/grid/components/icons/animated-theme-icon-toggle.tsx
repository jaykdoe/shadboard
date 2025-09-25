import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const ThemeToggle = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isChecked, setIsChecked] = useState(false);

  // const handleToggle = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleToggle = () => {setIsChecked(!isChecked); setTheme(theme === 'light' ? 'dark' : 'light');};
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleToggle();
    }
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <StyledWrapper className={theme === 'light' ? 'light-mode' : 'dark-mode'}>
      <label htmlFor="theme-toggle" className="theme-toggle st-sunMoonThemeToggleBtn" tabIndex={0} onClick={setIsChecked} onKeyDown={handleKeyDown}>
        <input type="checkbox" id="theme-toggle" className="theme-toggle-input" onChange={!isChecked ? handleToggle : () => setIsChecked} checked={isChecked} />
        <svg width={20} height={20} viewBox="0 0 22 22" fill="currentColor" className="theme-toggle-icon" strokeWidth={1} stroke="#ffdf20">
          <mask id="moon-mask">
            <rect x={0} y={0} width={20} height={20} fill="white" />
            <circle cx={11} cy={3} r={8} fill="black" />
          </mask>
          <circle className="sun-moon" cx={10} cy={10} r={8} fill={theme === 'dark' ? "#ffdf2069" : "#ff6900"} mask="url(#moon-mask)" />
          <g>
            <circle className="sun-ray" fill="#ff6900" cx={18} cy={10} r="1.5" />
            <circle className="sun-ray" fill="#ff6900" cx={14} cy="16.928" r="1.5" />
            <circle className="sun-ray" fill="#ff6900" cx={6} cy="16.928" r="1.5" />
            <circle className="sun-ray" fill="#ff6900" cx={2} cy={10} r="1.5" />
            <circle className="sun-ray" fill="#ff6900" cx={6} cy="3.1718" r="1.5" />
            <circle className="sun-ray" fill="#ff6900" cx={14} cy="3.1718" r="1.5" />
          </g>
        </svg>
      </label>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .theme-toggle {
    color: #bbb;
    width: 3em;
  }

  .theme-toggle-input {
    display: none;
  }

    &.light-mode .theme-toggle-icon svg {
    transform: rotate(0deg);
  }
  
    &.dark-mode .theme-toggle-icon svg {
    transform: rotate(40deg);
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

  .theme-toggle-icon svg{
    position: absolute;
    left: 0;
    width: 100%;
    height: 100%;
    transition: transform 0.4s ease;
  }

  .theme-toggle-icon .sun-moon {
    transform-origin: center center;
    transition: inherit;
    transform: scale(1);
  }

  .theme-toggle-icon .sun-ray {
    transform-origin: center center;
    transform: scale(0);
  }

  .theme-toggle-icon mask > circle {
    transition: transform 0.64s cubic-bezier(0.41, 0.64, 0.32, 1.575);
    transform: translate(0px, 0px);
  }

  .theme-toggle-icon .sun-ray:nth-child(2) {
    animation-delay: 0.05s !important;
  }
  .theme-toggle-icon .sun-ray:nth-child(3) {
    animation-delay: 0.1s !important;
  }
  .theme-toggle-icon .sun-ray:nth-child(4) {
    animation-delay: 0.17s !important;
  }
  .theme-toggle-icon .sun-ray:nth-child(5) {
    animation-delay: 0.25s !important;
  }
  .theme-toggle-icon .sun-ray:nth-child(6) {
    animation-delay: 0.29s !important;
  }

  .theme-toggle-input:checked + .theme-toggle-icon {
    transform: rotate(90deg);
  }
  .theme-toggle-input:checked + .theme-toggle-icon mask > circle {
    transform: translate(16px, -3px);
  }
  .theme-toggle-input:checked + .theme-toggle-icon .sun-moon {
    transform: scale(0.55);
  }
  .theme-toggle-input:checked + .theme-toggle-icon .sun-ray {
    animation: showRay1832 0.4s ease 0s 1 forwards;
  }

  @keyframes showRay1832 {
    0% {
      transform: scale(0);
    }
    100% {
      transform: scale(1);
    }
  }
`;

export default ThemeToggle;
