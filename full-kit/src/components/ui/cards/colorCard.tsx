import React from 'react';
import styled from 'styled-components';

interface ColorCardProps {
    icon: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode>>;
    name?: string;
    description?: string;
    iconSet?: string;
  }
  
  const ColorCard: React.FC<ColorCardProps> = ({ icon, name, iconSet, description }) => {
  return (
    <StyledWrapper>
      <div className="container">
        {/* <div className="loader" style={{-clr: '#01e100', -i: 1}} />
        <div className="loader" style={{-clr: '#f50076', -i: 2}} /> */}
        {/* <div className="loader" style={{-clr:'#00e6fd', -i: 3}}> */}
        <div className="loader">
            {icon}
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`

  .container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
  }

  .loader {
    position: relative;
    width: 150px;
    height: 150px;
    background: rgba(45, 45, 45, 1);
    overflow: hidden;
    transform: rotate(calc(90deg * var(3)));
  }

  .loader::before {
    content: "";
    position: absolute;
    width: 300px;
    height: 300px;
    background: radial-gradient(var(#00e6fd), transparent);
    animation: animate 1.5s linear infinite;
  }

  .loader::after {
    content: "";
    position: absolute;
    inset: 2px;
    background: rgba(45, 45, 45, 0.9);
  }

  @keyframes animate {
    0% {
      transform: translate(-150px, -150px);
    }
    25% {
      transform: translate(0px, -150px);
    }
    50% {
      transform: translate(0px, 0px);
    }
    75% {
      transform: translate(-150px, 0px);
    }
    100% {
      transform: translate(-150px, -150px);
    }
  }`;

export default ColorCard;
