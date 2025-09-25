import React, { useRef } from 'react';
import styled from 'styled-components';

const CopyComponentId = ({ componentId }) => {
  const copyTextRef = useRef(null);

  const handleCopy = () => {
    const input = copyTextRef.current.querySelector("input.text");
    input.select();
    document.execCommand("copy");
    copyTextRef.current.classList.add("active");
    window.getSelection().removeAllRanges();
    setTimeout(() => {
      copyTextRef.current.classList.remove("active");
    }, 2500);
  };

  return (
    <StyledWrapper>
      <div className="container w-[300px] max-h-[35px] h-[35px]">
        <div className="copy-text max-h-[25px] h-[25px]" ref={copyTextRef}>
          <input type="text" className="text" value={componentId} readOnly />
          <button onClick={handleCopy}><i className="fa fa-clone"></i></button>
        </div>
      </div>
    </StyledWrapper>
  );
}
const CopyPlus = () => {
  return(
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy-plus">
      <line x1="15" x2="15" y1="12" y2="18"/>
      <line x1="12" x2="18" y1="15" y2="15"/>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
    </svg>
  )
}
const StyledWrapper = styled.div`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    font-family: "Roboto", sans-serif;
    background: #18181b;
  }
  .container {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  .copy-text {
    position: relative;
    padding: 2px;
    background: #09090b;
    border: 1px solid #52525b;
    border-radius: 50px;
    display: flex;
  }
  .copy-text input.text {
    padding: 6px;
    margin-left: 12px;
    font-size: 8px;
    color: #52525b;
    background: #09090b;
    border: none;
    outline: none;
  }
  .copy-text button {
    padding: 5px;
    margin-top: 4px;
    margin-right: 6px;
    height: 25px;
    background: #52525b;
    color: #09090b;
    font-size: 12px;
    border: none;
    outline: none;
    border-radius: 10px;
    cursor: pointer;
    position: relative;
  }
  .copy-text button:active {
    background: #10b981;
  }
  .copy-text button::before {
    content: "Copied";
    position: absolute;
    top: -45px;
    right: 0;
    background: #10b981;
    padding: 8px 10px;
    border-radius: 20px;
    font-size: 15px;
    display: none;
  }
  .copy-text button::after {
    content: "";
    position: absolute;
    top: -20px;
    right: 25px;
    width: 10px;
    height: 10px;
    background: #10b981;
    transform: rotate(45deg);
    display: none;
  }
  .copy-text.active button::before,
  .copy-text.active button::after {
    display: block;
  }
`;

export default CopyComponentId;

