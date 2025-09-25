import React from 'react';
import styled from 'styled-components';

const BluetoothButton = () => {
  return (
    <StyledWrapper>
      <div>
        <label className="wrap" htmlFor="button">
          <input type="checkbox" aria-label="Bluetooth" id="wtf" />
          <button title="button" className="button">
            <div className="corner" />
            <div className="inner">
              <svg width={390} height={430} viewBox="0 0 390 430" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g className="symbol" filter="url(#inset-shadow)">
                  <path fillRule="evenodd" clipRule="evenodd" d="M202.884 13.3026C196.814 7.84601 188.099 6.46854 180.642 9.78694C173.182 13.1055 168.377 20.4983 168.377 28.6551V164.683L78.6175 75.0327C70.5431 66.9664 57.4523 66.9664 49.3779 75.0327C41.3037 83.0988 41.3037 96.1768 49.3779 104.243L159.813 214.548L49.3787 324.853C41.3045 332.919 41.3045 345.997 49.3787 354.063C57.453 362.129 70.5439 362.129 78.6182 354.063L168.377 264.413V400.441C168.377 408.598 173.182 415.99 180.642 419.309C188.099 422.629 196.814 421.251 202.884 415.794L306.262 322.847C310.618 318.931 313.105 313.35 313.105 307.495C313.105 301.639 310.618 296.06 306.262 292.142L219.958 214.548L306.262 136.954C310.618 133.037 313.105 127.457 313.105 121.602C313.105 115.746 310.618 110.166 306.262 106.249L202.884 13.3026ZM261.524 307.495L209.728 260.926V354.063L261.524 307.495ZM261.524 121.602L209.728 168.171V75.0327L261.524 121.602Z" />
                  <circle cx={343} cy={215} r={30} />
                  <circle cx={46} cy={215} r={30} />
                </g>
                <g className="symbol-path symbol-path-glow">
                  <circle cx={343} cy={215} r={30} />
                  <circle cx={46} cy={215} r={30} />
                  <path d="M188.5 213.5L189.5 29L291.5 122C200.028 205.699 151.078 251.942 64 340" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M188.5 215.5L189.5 400L291.5 307C200.028 223.301 151.078 177.058 64 89" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <g className="symbol-path">
                  <circle cx={343} cy={215} r={10} />
                  <circle cx={46} cy={215} r={10} />
                  <path d="M188.5 213.5L189.5 29L291.5 122C200.028 205.699 151.078 251.942 64 340" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M188.5 215.5L189.5 400L291.5 307C200.028 223.301 151.078 177.058 64 89" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                  <defs>
                    <filter id="inset-shadow">
                      <feOffset dx={0} dy={0} />
                      <feGaussianBlur stdDeviation={10} result="offset-blur" />
                      <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
                      <feFlood floodColor="black" floodOpacity={1} result="color" />
                      <feComposite operator="in" in="color" in2="inverse" result="shadow" />
                      <feComposite operator="over" in="shadow" in2="SourceGraphic" />
                      <feDropShadow dx={5} dy={5} stdDeviation={0} floodOpacity="0.2" floodColor="white" />
                    </filter>
                  </defs>
                </defs>
              </svg>
            </div>
          </button>
          <div className="led" />
          <div className="bg">
            <div className="shine-1" />
            <div className="shine-2" />
          </div>
          <div className="bg-glow" />
        </label>
        <div className="noise">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="noise-pattern" patternUnits="userSpaceOnUse" width={500} height={500}>
                <filter id="noise" x={0} y={0}>
                  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves={3} stitchTiles="stitch" />
                  <feBlend mode="screen" />
                </filter>
                <rect width={500} height={500} filter="url(#noise)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#noise-pattern)" />
          </svg>
        </div>
        <label className="popup" htmlFor="wtf">
              <div className="popup-content">
                <div className="popup-header">Open settings</div>
              </div>
            </label>
          </div>
          <div className="settings-wrapper">
            <input type="radio" name="menu" id="main" defaultChecked style={{display: 'none'}} />
            <input type="radio" name="menu" id="lgtv" style={{display: 'none'}} />
            <input type="checkbox" id="lgtv-paired" defaultChecked style={{display: 'none'}} />
            <input type="checkbox" id="lgtv-connected" style={{display: 'none'}} />
            <input type="radio" name="menu" id="lrls" style={{display: 'none'}} />
            <input type="checkbox" id="lrls-paired" style={{display: 'none'}} />
            <input type="checkbox" id="lrls-connected" style={{display: 'none'}} />
            <input type="radio" name="menu" id="jiph" style={{display: 'none'}} />
            <input type="radio" name="menu" id="d77c" style={{display: 'none'}} />
            <input type="radio" name="menu" id="undv" style={{display: 'none'}} />
            <div className="settings">
              <div className="settings-inner">
                <div className="settings-header">
                  <div className="header-main">
                    <label className="back" htmlFor="wtf">
                      <div className="back-text">&lt; Back</div>
                    </label>
                    <div className="vertical-line" />
                    <div className="settings-title">Bluetooth settings</div>
                  </div>
                  <div className="header-sub">
                    <label className="back" htmlFor="main">
                      <div className="back-text">&lt; Back</div>
                    </label>
                    <div className="vertical-line" />
                    <div className="settings-title" />
                  </div>
                </div>
                <div className="settings-content">
                  <div className="spinner loading">
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                    <div className="spinner-blade" />
                  </div>
                  <div className="settings-buttons">
                    <label className="settings-button" htmlFor="lgtv">
                      <div className="settings-button-content">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M21,16H3V4H21M21,2H3C1.89,2 1,2.89 1,4V16A2,2 0 0,0 3,18H10V20H8V22H16V20H14V18H21A2,2 0 0,0 23,16V4C23,2.89 22.1,2 21,2Z" />
                        </svg>
                        LG TV 55&quot;
                      </div>
                    </label>
                    <label className="settings-button" htmlFor="lrls">
                      <div className="settings-button-content">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M12,12A3,3 0 0,0 9,15A3,3 0 0,0 12,18A3,3 0 0,0 15,15A3,3 0 0,0 12,12M12,20A5,5 0 0,1 7,15A5,5 0 0,1 12,10A5,5 0 0,1 17,15A5,5 0 0,1 12,20M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8C10.89,8 10,7.1 10,6C10,4.89 10.89,4 12,4M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2Z" />
                        </svg>
                        Living Room Speaker
                      </div>
                    </label>
                    <label className="settings-button" htmlFor="jiph">
                      <div className="settings-button-content">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                          <path fill="currentColor" d="M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V3C19,1.89 18.1,1 17,1Z" />
                        </svg>
                        Jessie&quot;s iPhone
                      </div>
                    </label>
                    <label className="settings-button" htmlFor="d77c">
                      <div className="settings-button-content">
                        <div className="spinner">
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                        </div>
                        D77CACC0231C8ADF
                      </div>
                    </label>
                    <label className="settings-button" htmlFor="undv">
                      <div className="settings-button-content">
                        <div className="spinner">
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                        </div>
                        Unknown device
                      </div>
                    </label>
                    <label className="settings-button" htmlFor="undv">
                      <div className="settings-button-content">
                        <div className="spinner">
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                          <div className="spinner-blade" />
                        </div>
                        Unknown device
                      </div>
                    </label>
                  </div>
                  <div className="settings-device">
                    <div id="device" className="section">
                      <div className="section-heading">Device</div>
                      <div id="device-name" className="section-text">Name:</div>
                      <div id="device-status" className="section-text">Status:</div>
                    </div>
                    <div id="use-for" className="section">
                      <div className="section-heading">Use for</div>
                      <div className="section-text">
                        Audio:
                        <label className="switch switch-lgtv">
                          <input type="checkbox" />
                          <span className="slider" />
                        </label>
                        <label className="switch switch-lrls">
                          <input type="checkbox" />
                          <span className="slider" />
                        </label>
                      </div>
                      <div className="section-text">
                        Video:
                        <label className="switch switch-lgtv">
                          <input type="checkbox" />
                          <span className="slider" />
                        </label>
                        <label className="switch switch-lrls">
                          <input type="checkbox" />
                          <span className="slider" />
                        </label>
                      </div>
                    </div>
                    <div className="section-bottom-buttons">
                      <div className="buttons-pair">
                        <label id="device-pair-lgtv" htmlFor="lgtv-paired" className="section-text section-pair">
                        </label>
                        <label id="device-pair-lrls" htmlFor="lrls-paired" className="section-text section-pair">
                        </label>
                        <label tabIndex={0} id="device-pair-dummy" htmlFor="lrls-paired" className="section-text section-pair">
                          <div className="spinner">
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                            <div className="spinner-blade" />
                          </div>
                        </label>
                      </div>
                      <div className="buttons-connect">
                        <label id="device-connect-lgtv" htmlFor="lgtv-connected" className="section-text section-connect">
                        </label>
                        <label id="device-connect-lrls" htmlFor="lrls-connected" className="section-text section-connect">
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer">
          <div className="footer-left">
            <div className="footer-left-text">
              <span>Powered by</span>
              <a href="https://github.com/mauikit/maui" target="_blank" rel="noreferrer noopener">
                <span>maui</span>
              </a>
            </div>
          </div>
          <div className="footer-right">
            <div className="footer-right-text">
              <span>Version</span>
              <span>1.0.0</span>
            </div>
          </div>
        </div>   

    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .wrap {
    --radius: 30px;
    --bg: #2c3238;

    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    position: relative;
  }

  .wrap::before {
    content: "";
    position: absolute;
    width: 350px;
    height: 300px;
    border-radius: 50px;
    background-color: rgba(255, 255, 255, 0.05);
    filter: blur(60px);
    transform: skewY(-20deg);
    pointer-events: none;
  }

  .wrap::after {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50px;
    background-color: rgba(0, 0, 0, 0.5);
    filter: blur(30px);
  }

  .wrap input {
    position: absolute;
    opacity: 0;
    width: 100%;
    height: 100%;
    inset: 0;
    z-index: 999;
    cursor: pointer;
  }

  .button {
    position: relative;
    overflow: hidden;
    width: 154px;
    height: 150px;
    background-color: var(--bg);
    z-index: 2;
    border: transparent;
    border-radius: var(--radius);
    box-shadow:
      inset 0 1px 1px rgb(255 255 255 / 40%),
      inset 0 -6px 1px -4px #0084ff,
      inset 0 -15px 6px -8px #003cff;
    transition: all 0.3s ease;
  }
  .button::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: calc(var(--radius) * 0.8);
    border-top: 50px solid #414244;
    border-left: 40px solid #2b2b2c;
    border-right: 40px solid #2b2b2c;
    border-bottom: 50px solid #15161a;
    filter: blur(6px);
    transition: all 0.5s ease;
  }

  .button::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    margin: auto;
    top: 101%;
    height: 50px;
    width: 120px;
    border-radius: 50px 50px 0 0;
    background: #009cff;
    filter: contrast(10) blur(7px);
    transition: all 0.3s ease;
    opacity: 1;
  }

  .button .corner {
    transition: all 0.4s ease;
    opacity: 0.1;
  }
  .button .corner::before,
  .button .corner::after {
    content: "";
    position: absolute;
    top: 0;
    border-top: 55px solid white;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    filter: blur(6px);
  }
  .button .corner::before {
    left: 8px;
    transform: rotate(-40deg);
  }
  .button .corner::after {
    right: 8px;
    transform: rotate(40deg);
  }

  .wrap input:hover + .button .corner {
    opacity: 0.15;
  }

  .button .inner {
    z-index: 9;
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    inset: 22px 20px;
    border-radius: calc(var(--radius) * 0.85);
    background: linear-gradient(180deg, #232324 5%, #46484b 100%);
    transition: all 0.3s ease;
    box-shadow:
      inset 0 -5px 15px -1px rgba(0, 0, 0, 0.3),
      inset 0 -4px 3px -3px black,
      inset 0 -10px 20px -8px rgb(255 255 255 / 40%),
      inset 0 1px 0 1px rgb(255 255 255 / 20%);
  }
  .button .inner svg {
    display: block;
    overflow: visible;
    height: 45%;
  }
  .button .inner svg .symbol {
    fill: #212123;
  }
  .button .inner svg .symbol-path {
    filter: brightness(1.1) contrast(1.1);
  }
  .button .inner svg .symbol-path path {
    stroke-dasharray: 650;
    stroke-dashoffset: -650;
    strokeWidth: 5;
    stroke: #3c69ff;
    animation: symbolPath 2s ease-in-out;
  }
  .button .inner svg .symbol-path-glow path {
    stroke-dasharray: 650;
    stroke-dashoffset: -650;
    strokeWidth: 30;
    stroke: #0231ce;
    filter: blur(30px);
    animation: symbolPath 2s ease-in-out;
  }
  .button .inner svg .symbol-path circle {
    fill: #3c69ff;
    opacity: 0;
    animation: symbolCircle 2s ease-in-out;
  }
  .button .inner svg .symbol-path-glow circle {
    fill: #0231ce;
    filter: blur(30px);
    opacity: 0;
    animation: symbolCircle 2s ease-in-out;
  }

  .bg {
    background-color: black;
    position: absolute;
    inset: -7px;
    border-radius: calc(var(--radius) * 1.25);
    box-shadow: 0 20px 10px -10px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    overflow: hidden;
    z-index: 1;
  }
  .bg::before {
    content: "";
    position: absolute;
    border-radius: inherit;
    box-shadow:
      inset 0 -2px 0px -1px rgb(120 176 255 / 32%),
      inset 0 0 5px 1px black,
      inset 0 0 0 1px black;
    inset: 0;
    z-index: 1;
  }

  .bg .shine-1,
  .bg .shine-2::before {
    content: "";
    position: absolute;
    z-index: 0;
    transition: all 0.3s ease;
    background: rgba(0, 60, 255, 1);
    width: 10px;
    height: 10px;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    border-radius: 50%;
    filter: blur(2px);
    transform: translateY(0) scale(0);
    animation: bg 2.4s linear 0.3s;
  }
  .bg .shine-2::before {
    animation: bg 2.4s linear infinite;
  }
  .bg .shine-2 {
    transition: all 0.5s linear;
    opacity: 0;
  }

  .led {
    position: absolute;
    z-index: 10;
    top: 100%;
    border-radius: 50%;
    width: 6px;
    height: 6px;
    margin-top: 22px;
    transition: all 0.3s ease;
    background-color: #3aeaf3;
    box-shadow:
      0 -10px 35px 17px #003cff,
      inset 0 1px 2px 0px rgba(255, 255, 255, 0.6),
      0 0 0px 3px rgb(0 0 0 / 60%),
      0 0 2px 4px rgb(0 79 152 / 80%);
  }

  .noise {
    position: absolute;
    top: -20px;
    bottom: -20px;
    left: 0;
    right: 0;
    opacity: 0.08;
    mask-image: linear-gradient(
      transparent 5%,
      white 30%,
      white 70%,
      transparent 95%
    );
    filter: grayscale(1);
  }

  /** STATES */

  .wrap input:active + .button .inner svg .symbol-path path,
  .wrap input:active + .button .inner svg .symbol-path-glow path,
  .wrap input:active + .button .inner svg .symbol-path circle,
  .wrap input:active + .button .inner svg .symbol-path-glow circle,
  .wrap input:active + .button ~ .bg .shine-1 {
    animation: none;
  }
  .wrap input:checked + .button .inner svg .symbol-path path,
  .wrap input:checked + .button .inner svg .symbol-path-glow path {
    animation: symbolPath2 2s ease-in-out reverse;
  }
  .wrap input:checked + .button .inner svg .symbol-path path {
    stroke: #b48518;
  }
  .wrap input:checked + .button .inner svg .symbol-path-glow path {
    stroke: #714b00;
  }
  .wrap input:checked + .button .inner svg .symbol-path circle {
    fill: #b48518;
  }
  .wrap input:checked + .button .inner svg .symbol-path-glow circle {
    fill: #714b00;
  }
  .wrap input:hover + .button {
    transform: scale(1.02);
  }
  .wrap input:active + .button {
    transform: scale(0.97);
    filter: contrast(1.07);
    background-color: transparent;
  }
  .wrap input:active + .button::before {
    box-shadow: 0 -10px 10px 10px black;
  }
  .wrap input:active + .button .inner {
    background: linear-gradient(180deg, #232324 5%, #3b3d40 100%);
    box-shadow:
      inset 0 -5px 15px -1px rgba(0, 0, 0, 0.3),
      inset 0 -4px 3px -3px black,
      inset 0 -10px 20px -8px rgb(255 255 255 / 20%),
      inset 0 1px 0 1px rgb(255 255 255 / 10%);
    transform: scale(0.95);
  }
  .wrap input:checked + .button ~ .bg .shine-1 {
    background-color: rgba(255, 187, 0, 0.7);
  }
  .wrap input:not(:checked):hover + .button ~ .bg .shine-2 {
    opacity: 1;
  }
  .wrap input:active + .button .corner,
  .wrap input:active + .button ~ .bg-glow,
  .wrap input:not(:checked):active + .button ~ .bg .shine-2 {
    opacity: 0;
  }

  .bg-glow {
    transition: all 0.5s linear;
  }
  .bg-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 30px;
    background: linear-gradient(to bottom, #984fff 0%, black 100%);
    filter: blur(12px);
    opacity: 0;
    animation: bgGlow 3s linear backwards;
  }

  @keyframes bgGlow {
    0% {
      opacity: 0;
    }
    40% {
      opacity: 1;
    }
    80%,
    100% {
      opacity: 0;
    }
  }

  .wrap input:checked + .button ~ .bg-glow::before {
    background: linear-gradient(to bottom, #ff2200 0%, black 100%);
    animation: bgGlow2 3s linear backwards;
  }
  @keyframes bgGlow2 {
    0% {
      opacity: 0;
    }
    40% {
      opacity: 1;
    }
    70%,
    100% {
      opacity: 0;
    }
  }

  .wrap input:checked + .button ~ .led {
    animation: ledTurnOff 3s linear forwards;
  }

  @keyframes ledTurnOff {
    30%,
    60% {
      background-color: #ffdf4e;
      box-shadow:
        0 -10px 35px 17px rgba(255, 200, 0, 0.6),
        inset 0 1px 2px 0px white,
        0 0 0px 3px rgb(0 0 0 / 60%),
        0 0 2px 4px rgba(152, 119, 0, 0.3);
    }
    60.1%,
    65% {
      background-color: black;
      box-shadow:
        0 -10px 35px 17px transparent,
        inset 0 1px 2px 0px transparent,
        0 0 0px 3px rgb(0 0 0 / 10%),
        0 0 2px 4px transparent;
    }
    65.1%,
    70% {
      background-color: #ffdf4e;
      box-shadow:
        0 -10px 35px 17px rgba(255, 200, 0, 0.6),
        inset 0 1px 2px 0px white,
        0 0 0px 3px rgb(0 0 0 / 60%),
        0 0 2px 4px rgba(152, 119, 0, 0.3);
    }
    70.1%,
    100% {
      background-color: black;
      box-shadow:
        0 -10px 35px 17px transparent,
        inset 0 1px 2px 0px transparent,
        0 0 0px 3px rgb(0 0 0 / 10%),
        0 0 2px 4px transparent;
    }
  }

  .wrap input:checked + .button {
    animation: reflexLedTurnOff 3s linear forwards;
  }

  @keyframes reflexLedTurnOff {
    30%,
    60% {
      box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.4),
        inset 0 -6px 1px -4px #9b8100,
        inset 0 -15px 6px -8px #373326;
    }
    60.1%,
    65% {
      box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.4),
        inset 0 -6px 1px -4px rgba(255, 255, 255, 0.1),
        inset 0 -15px 6px -8px rgba(255, 255, 255, 0.1);
    }
    65.1%,
    70% {
      box-shadow:
        inset 0 1px 1px rgb(255 255 255 / 40%),
        inset 0 -6px 1px -4px #9b8100,
        inset 0 -15px 6px -8px #373326;
    }
    70.1%,
    100% {
      box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.4),
        inset 0 -6px 1px -4px rgba(255, 255, 255, 0.1),
        inset 0 -15px 6px -8px rgba(255, 255, 255, 0.1);
    }
  }

  .wrap input:checked + .button::after {
    animation: reflexLedBlurTurnOff 3s linear forwards;
  }

  @keyframes reflexLedBlurTurnOff {
    30%,
    60% {
      background: #ffc400;
    }
    60.1%,
    65% {
      background: transparent;
    }
    65.1%,
    70% {
      background: #ffc400;
    }
    70.1%,
    100% {
      background: transparent;
    }
  }

  .wrap input:checked + .button ~ .bg::before {
    animation: bgBeforeTurnOff 3s linear forwards;
  }

  @keyframes bgBeforeTurnOff {
    30%,
    60% {
      box-shadow:
        inset 0 -2px 0px -1px rgba(255, 230, 120, 0.3),
        inset 0 0 5px 1px black,
        inset 0 0 0 1px black;
    }
    60.1%,
    65% {
      box-shadow:
        inset 0 -2px 0px -1px rgba(160, 160, 160, 0.3),
        inset 0 0 5px 1px black,
        inset 0 0 0 1px black;
    }
    65.1%,
    70% {
      box-shadow:
        inset 0 -2px 0px -1px rgba(255, 230, 120, 0.3),
        inset 0 0 5px 1px black,
        inset 0 0 0 1px black;
    }
    70.1%,
    100% {
      box-shadow:
        inset 0 -2px 0px -1px rgba(160, 160, 160, 0.3),
        inset 0 0 5px 1px black,
        inset 0 0 0 1px black;
    }
  }

  @keyframes bg {
    0% {
      transform: translateY(0) scale(0);
    }
    12% {
      transform: translateY(0) scale(25);
    }
    60%,
    100% {
      transform: translateY(-280px) scale(20, 18);
    }
  }

  @keyframes symbolPath {
    0% {
      stroke-dashoffset: -650;
    }
    50% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 650;
    }
  }

  @keyframes symbolPath2 {
    0% {
      stroke-dashoffset: -650;
    }
    50% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 650;
    }
  }

  @keyframes symbolCircle {
    0% {
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
    
    .popup {
    position: absolute;
    z-index: -2;
    top: -2.5em;
    left: calc(2em + 4px);
    width: max-content;
    transform: translate(-50%);
    padding: 0.5em;
    color: #aeaeae;
    text-shadow: 0.5px 0.5px 2px #000;
    border-radius: 0.75em;
    border: 3px solid #000;
    opacity: 0;
    transition: 0.5s all;
    pointer-events: none;
    cursor: pointer;
    -webkit-user-select: none;
    user-select: none;
  }
  .popup .popup-header {
    translate: 0px 0px;
    transition: 0.2s all;
  }
  .popup:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    border-radius: calc(0.75em - 3px);
    background: linear-gradient(
      0deg,
      #262423,
      #403d3c 50%,
      #494a4e 50%,
      #494a4e 70%,
      #4e535e
    );
    transition: 0.2s box-shadow;
  }
  .popup:after {
    content: "";
    position: absolute;
    bottom: -1em;
    left: 0;
    right: 0;
    height: 2em;
  }
  .popup:active:before {
    box-shadow:
      inset 2px 4px 8px -4px #000,
      inset 2px 4px 8px -4px #0009;
  }
  .popup:active .popup-header {
    translate: 1px 1px;
  }
  #wtf:not(:checked)
    ~ .container
    #toggle:checked
    ~ .button-container
    .outer-button:hover
    ~ .popup,
  #wtf:not(:checked)
    ~ .container
    #toggle:checked
    ~ .button-container
    .popup:hover {
    pointer-events: auto;
    top: -3em;
    opacity: 1;
  }
   .settings-wrapper {
    position: absolute;
    z-index: -1;
    pointer-events: none !important;
    opacity: 0;
    width: calc(4em + 8px);
    height: calc(4em + 8px);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    transition:
      0.5s all allow-discrete,
      0.5s 0.5s opacity;
    overflow: hidden;
  }
  .settings {
    transition: 0.5s all;
    background: #3c3c3c;
    padding: 0.5em;
    border: 4px solid #000;
    background: conic-gradient(
      #3e3f41 10%,
      #59595b,
      #3e3f41 15%,
      #121316 39%,
      #121316 61%,
      #3e3f41 85%,
      #59595b,
      #3e3f41 90%
    );
    height: 100%;
    overflow: hidden;
    color: #fff;
    border-radius: 1em;
  }
  .settings .settings-inner {
    background: linear-gradient(180deg, #272729, #494a4e);
    height: 100%;
    border-radius: 1em;
    border: 1px solid #666666;
    overflow: hidden;
  }
  .settings .settings-header {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 3em;
    border-bottom: 1px solid #777;
    background: linear-gradient(180deg, #3d3d3f 50%, #2e2e2f 50%, #343537);
    border-top-left-radius: 1em;
    border-top-right-radius: 1em;
  }
  .settings .settings-header > div {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-top-left-radius: 1em;
    border-top-right-radius: 1em;
    opacity: 0;
    pointer-events: none;
    display: flex;
    align-items: center;
    padding: 0.5em;
    gap: 0.5em;
    transition: 0.3s opacity linear;
  }
  .settings .settings-header > div .back {
    color: #aeaeae;
    -webkit-user-select: none;
    user-select: none;
    padding: 0.25em;
    border-radius: 0.75em 6px 6px;
    cursor: pointer;
    outline: 1px solid rgba(119, 119, 119, 0);
    transition: 0.2s all;
  }
  .settings .settings-header > div .back .back-text {
    transition: 0.2s all;
  }
  .settings .settings-header > div .back:hover {
    background-color: #ffffff0a;
    outline: 1px solid rgba(119, 119, 119, 0.5333333333);
  }
  .settings .settings-header > div .back:active {
    background-color: #4040401a;
    outline: 1px solid #777;
    box-shadow: inset 1px 2px 4px -2px #000;
  }
  .settings .settings-header > div .back:active .back-text {
    translate: 1px 1px;
  }
  .settings .settings-header > div .vertical-line {
    height: 1.5em;
    width: 1px;
    background: #777;
    box-shadow: 1px 1px #000;
  }
  .settings .settings-header > div .settings-title {
    font-weight: 700;
  }
  .settings .settings-header .header-sub .settings-title:before {
    content: "";
    transition: content 0s 0.3s;
    transition-delay: 0.3s;
    transition-behavior: allow-discrete;
  }
  .settings .settings-content {
    position: relative;
    height: 100%;
    width: 100%;
    isolation: isolate;
  }
  .settings .settings-content .loading {
    position: absolute;
    z-index: -1;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -150%);
    transition: 0s 0.5s opacity;
  }
  .settings .settings-buttons {
    display: flex;
    padding: 0 1em;
    flex-direction: column;
    gap: 1em;
    opacity: 0;
    transition: 0s 0.5s opacity;
    height: calc(100% - 3em);
    overflow: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(119, 119, 119, 0) rgba(60, 60, 60, 0);
    transition:
      0.5s all,
      0.5s 1.5s scrollbar-color,
      0.5s 0s opacity,
      0s 0s pointer-events;
    transition-behavior: allow-discrete;
    pointer-events: none;
  }
  .settings .settings-button {
    position: relative;
    padding: 0.5em;
    border-radius: 4px;
    cursor: pointer;
    transition: 0.2s all;
    outline: 1px solid rgba(119, 119, 119, 0);
    width: 100%;
    isolation: isolate;
    overflow: hidden;
    flex-shrink: 0;
  }
  .settings .settings-button:first-child {
    margin-top: 1em;
  }
  .settings .settings-button:last-child {
    margin-bottom: 1em;
  }
  .settings .settings-button .settings-button-content {
    position: relative;
    transition: 0.2s all;
    width: 100%;
    display: flex;
    justify-content: left;
    align-items: center;
    gap: 0.5em;
  }
  .settings .settings-button svg {
    width: 1.5em;
    height: 1.5em;
    color: #aeaeae;
  }
  .settings .settings-button:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: linear-gradient(#ffffff0a 50%, #0000 50%);
    opacity: 0;
    transition: 0.5s all;
  }
  .settings .settings-button:hover {
    outline: 1px solid rgba(119, 119, 119, 0.5333333333);
  }
  .settings .settings-button:hover:before {
    opacity: 1;
  }
  .settings .settings-button:active {
    background-color: #0000001a;
    outline: 1px solid #777;
    box-shadow: inset 2px 4px 4px -2px #000;
  }
  .settings .settings-button:active:before {
    opacity: 1;
  }
  .settings .settings-button:active .settings-button-content {
    translate: 1px 1px;
  }
  .settings .settings-device {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    height: 0;
    padding: 0.75em;
    overflow: hidden;
    transition: 0.5s all;
    outline: 0px solid #777;
  }
  .settings .settings-device .section {
    display: flex;
    flex-direction: column;
    gap: 0em;
    padding-bottom: 0.5em;
    border-bottom: 1px solid #777;
  }
  .settings .settings-device .section-heading {
    font-weight: 700;
  }
  .settings .settings-device .section-text {
    display: flex;
    justify-content: left;
    align-items: center;
    gap: 0.5em;
  }
  .settings .settings-device .section-text:after {
    content: "";
    transition: 0s 0.5s content;
    transition-behavior: allow-discrete;
  }
  .settings .settings-device #device-status:after {
    content: "Unpaired";
  }
  .settings .settings-device .switch {
    display: none;
    transition: 0s 0.5s display;
    transition-behavior: allow-discrete;
  }
  .settings .settings-device #use-for {
    display: flex;
    opacity: 0;
    pointer-events: none;
    transition:
      0.5s 0.5s pointer-events,
      0.5s 0.5s opacity;
    transition-behavior: allow-discrete;
    flex-direction: column;
    gap: 0.125em;
  }
  .settings .settings-device .section-bottom-buttons {
    position: absolute;
    pointer-events: auto;
    left: 1em;
    right: 1em;
    top: calc(12em - 4px);
    display: grid;
    gap: 1em;
    grid-template-columns: 1fr 1fr;
  }
  .settings .settings-device .section-pair,
  .settings .settings-device .section-connect {
    display: none;
    position: relative;
    justify-content: center;
    padding: 0.25em;
    border-radius: 6px;
    cursor: pointer;
    outline: 1px solid rgba(119, 119, 119, 0);
    transition:
      0.2s all,
      0.5s opacity,
      0s 0.5s display;
    transition-behavior: allow-discrete;
    overflow: hidden;
  }
  .settings .settings-device .section-pair:before,
  .settings .settings-device .section-connect:before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: linear-gradient(#ffffff0a 50%, #0000 50%);
    opacity: 0;
    transition: 0.5s all;
  }
  .settings .settings-device .section-pair:after,
  .settings .settings-device .section-connect:after {
    transition: 0s 0.5s content;
    transition-behavior: allow-discrete;
  }
  .settings .settings-device .section-pair:hover,
  .settings .settings-device .section-connect:hover {
    background-color: #ffffff0a;
    outline: 1px solid rgba(119, 119, 119, 0.5333333333);
  }
  .settings .settings-device .section-pair:hover:before,
  .settings .settings-device .section-connect:hover:before {
    opacity: 1;
  }
  .settings .settings-device .section-pair:active,
  .settings .settings-device .section-connect:active {
    background-color: #4040401a;
    outline: 1px solid #777;
    box-shadow: inset 1px 2px 4px -2px #000;
  }
  .settings .settings-device .section-pair:active:before,
  .settings .settings-device .section-connect:active:before {
    opacity: 1;
  }
  .settings .settings-device .section-pair:after {
    content: "Pair";
  }
  .settings .settings-device .section-connect {
    display: none;
    opacity: 0;
  }
  .settings .settings-device .section-connect:after {
    content: "Connect";
  }
  .settings * {
    white-space: nowrap;
  }
  #main:checked ~ .settings .settings-header .header-main {
    opacity: 1;
    pointer-events: auto;
  }
  #main:not(:checked) ~ .settings .settings-header .header-sub {
    opacity: 1;
    pointer-events: auto;
  }
  #main:not(:checked) ~ .settings .settings-buttons {
    height: 0;
  }
  #main:not(:checked) ~ .settings .settings-device {
    height: calc(100% - 3em);
    outline: 1px solid #777;
  }
  #main:not(:checked) ~ .settings .section-text:after {
    transition: 0s content;
  }
  #lgtv:checked ~ .settings .header-sub .settings-title:before {
    content: 'LG TV 55"';
    transition: content 0s;
  }
  #lgtv:checked ~ .settings #device-pair-lgtv {
    display: flex;
  }
  #lgtv:checked ~ .settings #device-name:after {
    content: 'LG TV 55"';
  }
  #lgtv:checked ~ .settings .switch-lgtv {
    display: flex;
  }
  #lgtv:checked ~ .settings #use-for {
    transition:
      0s 0.5s pointer-events,
      0.5s 0s opacity;
  }
  #lgtv:checked ~ #lgtv-paired:checked ~ .settings #device-status:after {
    content: "Paired";
  }
  #lgtv:checked ~ #lgtv-paired:checked ~ .settings .section-pair:after {
    content: "Forget";
  }
  #lgtv:checked ~ #lgtv-paired:checked ~ .settings #device-connect-lgtv {
    display: flex;
    opacity: 1;
  }
  #lgtv:checked ~ #lgtv-paired:checked ~ .settings #use-for {
    pointer-events: auto;
    opacity: 1;
  }
  #lgtv:checked
    ~ #lgtv-paired:checked
    ~ #lgtv-connected:checked
    ~ .settings
    #device-status:after {
    content: "Connected";
  }
  #lgtv:checked
    ~ #lgtv-paired:checked
    ~ #lgtv-connected:checked
    ~ .settings
    .section-connect:after {
    content: "Disconnect";
  }
  #lgtv:checked
    ~ #lgtv-paired:checked
    ~ #lgtv-connected:checked
    ~ .settings
    #device-connect-lgtv {
    display: flex;
  }
  #lrls:checked ~ .settings .header-sub .settings-title:before {
    content: "Living Room Speaker";
    transition: content 0s;
  }
  #lrls:checked ~ .settings #device-pair-lrls {
    display: flex;
  }
  #lrls:checked ~ .settings #device-name:after {
    content: "Living Room Speaker";
  }
  #lrls:checked ~ .settings .switch-lrls {
    display: flex;
  }
  #lrls:checked ~ .settings #use-for {
    transition:
      0s 0.5s pointer-events,
      0.5s 0s opacity;
  }
  #lrls:checked ~ #lrls-paired:checked ~ .settings #device-status:after {
    content: "Paired";
  }
  #lrls:checked ~ #lrls-paired:checked ~ .settings .section-pair:after {
    content: "Forget";
  }
  #lrls:checked ~ #lrls-paired:checked ~ .settings #device-connect-lrls {
    display: flex;
    opacity: 1;
  }
  #lrls:checked ~ #lrls-paired:checked ~ .settings #use-for {
    pointer-events: auto;
    opacity: 1;
  }
  #lrls:checked
    ~ #lrls-paired:checked
    ~ #lrls-connected:checked
    ~ .settings
    #device-status:after {
    content: "Connected";
  }
  #lrls:checked
    ~ #lrls-paired:checked
    ~ #lrls-connected:checked
    ~ .settings
    .section-connect:after {
    content: "Disconnect";
  }
  #lrls:checked
    ~ #lrls-paired:checked
    ~ #lrls-connected:checked
    ~ .settings
    #device-connect-lrls {
    display: flex;
  }
  .dummy #device-pair-dummy,
  #undv:checked ~ .settings #device-pair-dummy,
  #d77c:checked ~ .settings #device-pair-dummy,
  #jiph:checked ~ .settings #device-pair-dummy {
    display: flex;
    transition:
      0.2s all,
      0s 0s display;
  }
  #device-pair-dummy .spinner {
    display: none;
    font-size: inherit;
    transition: 0s 0s display allow-discrete;
  }
  #device-pair-dummy:after {
    content: "Pair";
    transition: 0s 0s content allow-discrete !important;
  }
  #device-pair-dummy:focus:after {
    content: "Pairing failed";
    transition: 0s 2s content allow-discrete !important;
  }
  #device-pair-dummy:focus .spinner {
    display: none;
    transition: 0s 2s display allow-discrete;
  }
  #device-pair-dummy:active:after {
    content: "Pairing...";
    transition: 0s 0s content allow-discrete !important;
  }
  #device-pair-dummy:active .spinner {
    display: block;
  }
  #jiph:checked ~ .settings .header-sub .settings-title:before {
    content: "Jessie's iPhone";
    transition: content 0s;
  }
  #jiph:checked ~ .settings #device-name:after {
    content: "Jessie's iPhone";
  }
  #d77c:checked ~ .settings .header-sub .settings-title:before {
    content: "D77CACC0231C8ADF";
    transition: content 0s;
  }
  #d77c:checked ~ .settings #device-name:after {
    content: "D77CACC0231C8ADF";
  }
  #undv:checked ~ .settings .header-sub .settings-title:before {
    content: "Unknown Device";
    transition: content 0s;
  }
  #undv:checked ~ .settings #device-name:after {
    content: "Unknown Device";
  }
  #wtf:checked ~ .container .popup {
    opacity: 0;
  }
  #wtf:checked ~ .container .outer-button,
  #wtf:checked ~ .container .bottom-dot {
    transition:
      0.5s all allow-discrete,
      0s opacity;
    opacity: 0;
    pointer-events: none;
  }
  #wtf:checked ~ .container .button-container {
    pointer-events: none;
  }
  #wtf:checked ~ .container .settings-wrapper {
    pointer-events: auto;
    opacity: 1;
    width: 20em;
    height: 20em;
    transition:
      0.5s all allow-discrete,
      0s 0s opacity;
  }
  #wtf:checked ~ .container .settings {
    padding: 1em;
    border-radius: 1.5em;
  }
  #wtf:checked ~ .container .loading {
    transition: 0.3s 1.5s opacity;
    opacity: 0;
  }
  #wtf:checked ~ .container .settings-buttons {
    scrollbar-width: thin;
    scrollbar-color: #777 #3c3c3c;
    transition:
      0.5s all,
      0.5s 1.5s scrollbar-color,
      0.5s 1.5s opacity,
      0s 1.5s pointer-events;
    transition-behavior: allow-discrete;
    pointer-events: auto;
    opacity: 1;
  }
  .spinner {
    font-size: 28px;
    position: relative;
    display: inline-block;
    width: 1em;
    height: 1em;
  }
  .spinner .spinner-blade {
    position: absolute;
    left: 0.4629em;
    bottom: 0;
    width: 0.074em;
    height: 0.2777em;
    border-radius: 0.0555em;
    background-color: transparent;
    -webkit-transform-origin: center -0.2222em;
    -ms-transform-origin: center -0.2222em;
    transform-origin: center -0.2222em;
    animation: spinner-fade9234 1s infinite linear;
  }
  .spinner .spinner-blade:nth-child(1) {
    -webkit-animation-delay: 0s;
    animation-delay: 0s;
    -webkit-transform: rotate(0deg);
    -ms-transform: rotate(0deg);
    transform: rotate(0);
  }
  .spinner .spinner-blade:nth-child(2) {
    -webkit-animation-delay: 83ms;
    animation-delay: 83ms;
    -webkit-transform: rotate(30deg);
    -ms-transform: rotate(30deg);
    transform: rotate(30deg);
  }
  .spinner .spinner-blade:nth-child(3) {
    -webkit-animation-delay: 0.166s;
    animation-delay: 0.166s;
    -webkit-transform: rotate(60deg);
    -ms-transform: rotate(60deg);
    transform: rotate(60deg);
  }
  .spinner .spinner-blade:nth-child(4) {
    -webkit-animation-delay: 0.249s;
    animation-delay: 0.249s;
    -webkit-transform: rotate(90deg);
    -ms-transform: rotate(90deg);
    transform: rotate(90deg);
  }
  .spinner .spinner-blade:nth-child(5) {
    -webkit-animation-delay: 0.332s;
    animation-delay: 0.332s;
    -webkit-transform: rotate(120deg);
    -ms-transform: rotate(120deg);
    transform: rotate(120deg);
  }
  .spinner .spinner-blade:nth-child(6) {
    -webkit-animation-delay: 0.415s;
    animation-delay: 0.415s;
    -webkit-transform: rotate(150deg);
    -ms-transform: rotate(150deg);
    transform: rotate(150deg);
  }
  .spinner .spinner-blade:nth-child(7) {
    -webkit-animation-delay: 0.498s;
    animation-delay: 0.498s;
    -webkit-transform: rotate(180deg);
    -ms-transform: rotate(180deg);
    transform: rotate(180deg);
  }
  .spinner .spinner-blade:nth-child(8) {
    -webkit-animation-delay: 0.581s;
    animation-delay: 0.581s;
    -webkit-transform: rotate(210deg);
    -ms-transform: rotate(210deg);
    transform: rotate(210deg);
  }
  .spinner .spinner-blade:nth-child(9) {
    -webkit-animation-delay: 0.664s;
    animation-delay: 0.664s;
    -webkit-transform: rotate(240deg);
    -ms-transform: rotate(240deg);
    transform: rotate(240deg);
  }
  .spinner .spinner-blade:nth-child(10) {
    -webkit-animation-delay: 0.747s;
    animation-delay: 0.747s;
    -webkit-transform: rotate(270deg);
    -ms-transform: rotate(270deg);
    transform: rotate(270deg);
  }
  .spinner .spinner-blade:nth-child(11) {
    -webkit-animation-delay: 0.83s;
    animation-delay: 0.83s;
    -webkit-transform: rotate(300deg);
    -ms-transform: rotate(300deg);
    transform: rotate(300deg);
  }
  .spinner .spinner-blade:nth-child(12) {
    -webkit-animation-delay: 0.913s;
    animation-delay: 0.913s;
    -webkit-transform: rotate(330deg);
    -ms-transform: rotate(330deg);
    transform: rotate(330deg);
  }
  @keyframes spinner-fade9234 {
    0% {
      background-color: #69717d;
    }
    to {
      background-color: transparent;
    }
  }
  .switch {
    position: relative;
    display: inline-block;
    width: 3em;
    height: 1.5em;
  }
  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: 0.4s;
    border-radius: 30px;
    box-shadow: inset 0 2px 5px -2px #080808cc;
  }
  .slider:before {
    position: absolute;
    content: "";
    height: 1.5em;
    width: 1.5em;
    border-radius: 20px;
    left: 0;
    bottom: 0;
    background: conic-gradient(#686868, #fff, #686868, #fff, #686868);
    box-shadow: 5px 2px 7px #0808084f;
    transition: 0.4s;
  }
  .switch input:checked + .slider {
    background-color: #51a8ef;
  }
  .switch input:checked + .slider:before {
    translate: 1.5em;
    box-shadow: -5px 2px 7px #0808084f;
  }`;

export default BluetoothButton;
