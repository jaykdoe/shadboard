import React, { useRef } from 'react';
import styled from 'styled-components';
// import { CopyButton } from "./copy-button";
import { useAlert } from "@/app/hook/AlertContext"
import { AnimatedCircleCheckmark } from "../icons/animated-circle-checkmark"
import { CopyButton } from "../buttons/copy-button";

interface CopyInputProps {
  componentId: string;
}
const CopyInput = ({ componentId }: CopyInputProps) => {
  const copyTextRef = useRef(null);
  const { openAlert, toastAlert, closeAlert }: any = useAlert();

   // COPY TO CLIPBOARD ALERT: A callback that is called when the user clicks the save button. It saves the layout to local storage.
   const copyToClipboardSuccess = () => {
    const Alert = () => {
      return(
      <div className="text-emerald-500 inline-flex gap-4">
        <AnimatedCircleCheckmark />
        Component Id: {componentId} copied to clipboard
        </div>
        )
    }
    toastAlert( <Alert /> );
    setTimeout(() => {
      closeAlert();
    }, 5000);
  };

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
      {/* <div className="container w-[300px] max-h-[35px] h-[35px]">
        <div className="copy-text max-h-[25px] h-[25px]" ref={copyTextRef}>
          <input type="text" className="text" value={componentId} readOnly />
          <button onClick={handleCopy}><i className="fa fa-clone"></i></button>
        </div>
      </div> */}

      <div className="flex shadow-sm copy-text min-h-[28px] max-h-[28px] min-w-full rounded-md hover:cursor-pointer group" ref={copyTextRef}>
      <input defaultValue={componentId} onClick={handleCopy} readOnly disabled="true" className="text py-1 indent-2 rounded-s-lg focus:outline-none hover:text-emerald-500 bg-[#18181b] hover:cursor-pointer" name="text" type="text"/>
      <span>
    {/* <button onClick={handleCopy} className="py-0 rounded-e-lg text-white bg-transparent  flex justify-center items-center my-auto align-middle w-6 h-6 top-[1px] right-0"> */}
    <CopyButton text={componentId} />
        {/* <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" className="pointer-events-none">
          <rect width={24} height={24} />
          <rect x={4} y={8} width={12} height={12} rx={1} className="copy-icon hover:text-emerald-500" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
          <path className="copy-icon" d="M8 6V5C8 4.44772 8.44772 4 9 4H19C19.5523 4 20 4.44772 20 5V15C20 15.5523 19.5523 16 19 16H18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2" />
        </svg> */}
      {/* </button> */}
      </span>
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
    padding-y: 3px;
    background: #09090b;
    border: 1px solid #52525b;
    border-radius: 10px;
    display: flex;
  }
  .copy-text input.text {
    padding: 6px;
    margin-left: 6px;
    font-size: 8px;
    color: #52525b;
    background: #09090b;
    border: none;
    outline: none;
  }
  .copy-text:hover {
  outline-width: 2px;
  outline-color:  #10b981;
  }
  .copy-text button {
    padding: 0px;
    margin-top: 0px;
    margin-right: 0px;
    height: 24px;
    background: transparent;
    color: #3f3f46;
    font-size: 12px;
    border: none;
    outline: none;
    border-radius: 5px;
    cursor: pointer;
    position: relative;
  }
  .copy-text button:active {
    background: transparent;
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
    .copy-icon {
      transition: stroke 0.2s ease-in-out;
      stroke: #52525b;
    }
  .copy-icon:hover {
    stroke-width: 2px;
    stroke: #10b981;
  }
      .copy-icon:active {
    stroke-width: 2px;
    stroke: #10b981;
  }
  .copy-button {
  position: absolute;
  text: #10b981;
  background: #10b981;
  }
`;

export default CopyInput;

