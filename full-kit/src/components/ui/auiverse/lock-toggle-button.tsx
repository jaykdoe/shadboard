import React from 'react';
import styled from 'styled-components';

interface LockToggleButtonProps {
width?: string | number;
height?: string | number;
checked?: boolean;
onChange?: (checked: boolean) => void;
}

const LockToggleButton: React.FC<LockToggleButtonProps> = ( { width = "45px", height = "45px", checked = false, onChange }) => {
    const [isChecked, setIsChecked] = React.useState(false);
  return (
    <StyledWrapper>
      <div>
        <input type="checkbox" id="lock" checked={isChecked} onChange={(e) => setIsChecked(e.target.isChecked)} />
        {/* <label htmlFor="lock" className={`lock-label w-[`+ (width + 20) +`px] h-[`+ (height + 20) +`px]`} > */}
          <span className="lock-wrapper">
            <span className={isChecked ? "shackle checked translate-x-[5px]" : "shackle unchecked"} />
            <svg className={isChecked ? "lock-body checked translate-x-[5px]" : "lock-body unchecked"} width={width} height={height} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M0 5C0 2.23858 2.23858 0 5 0H23C25.7614 0 28 2.23858 28 5V23C28 25.7614 25.7614 28 23 28H5C2.23858 28 0 25.7614 0 23V5ZM16 13.2361C16.6137 12.6868 17 11.8885 17 11C17 9.34315 15.6569 8 14 8C12.3431 8 11 9.34315 11 11C11 11.8885 11.3863 12.6868 12 13.2361V18C12 19.1046 12.8954 20 14 20C15.1046 20 16 19.1046 16 18V13.2361Z" fill="white" />
            </svg>
          </span>
        {/* </label> */}
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  #lock {
    display: none;
  }
  .lock-label {
    // width: 45px;
    // height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ff2056;
    border-radius: 15px;
    cursor: pointer;
    transition: all 0.3s;
  }
  .lock-wrapper {
    width: fit-content;
    height: fit-content;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transform: rotate(-10deg);
  }
  .shackle {
    background-color: transparent;
    height: 9px;
    width: 14px;
    border-top-right-radius: 10px;
    border-top-left-radius: 10px;
    border-top: 3px solid white;
    border-left: 3px solid white;
    border-right: 3px solid white;
    transition: all 0.3s;
  }
  .lock-body {
    width: 15px;
  }
  #lock:checked + .lock-label .lock-wrapper .shackle {
    transform: rotateY(150deg) translateX(3px);
    transform-origin: right;
  }
  #lock:checked + .lock-label {
    background-color: #00bc7d;
  }
  .lock-label:active {
    transform: scale(0.9);
  }`;

export default LockToggleButton;
