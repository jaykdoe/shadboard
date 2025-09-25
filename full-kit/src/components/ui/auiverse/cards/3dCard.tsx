import React from 'react';
import styled from 'styled-components';

interface ThreeDCardProps {
    icon: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode>>;
    name?: string;
    description?: string;
    iconSet?: string;
  }
  
  const ThreeDCard: React.FC<ThreeDCardProps> = ({ icon, name, iconSet, description }) => {
  return (
    <StyledWrapper>
      <div className="cards">
        <figure className="card">
        <span id="icon1" className="absolute z-1  top-[30px] left-[30px] text-rose-500 text-6xl stroke-3 stroke-accent group-hover:animate-wiggle hover:text-white transition-all delay-500 duration-500 ease-in-out">
            {icon}
            </span>
            <span id="icon2" className="absolute z-2 top-[30px] left-[30px] text-white text-6xl stroke-3 stroke-accent group-hover:animate-wiggle hover:text-rose-500 transition-all delay-100 duration-500 ease-in-out">
            {icon}
            </span>
          <figcaption className="card_title">{name}</figcaption>
        </figure>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .cards {
    perspective: 500px;
  }

  .card {
    width: 50px;
    height: 500px;
    background: #16161d;
    border: 2px solid #555555;
    border-radius: 4px;
    position: relative;
    transform-style: preserve-3d;
    will-change: transform;
    transition: transform .5s;
  }

  .card:hover {
    transform: translateZ(10px) rotateX(20deg) rotateY(20deg);
  }

  .card_title {
    color: #fff;
    position: absolute;
    top: 60%;
    right: 20px;
    transform: translateY(-50%);
    transition: transform .5s;
    font: 700 1.5rem monospace;
    text-shadow: -1px -1px 0 #000,  
      1px -1px 0 #000,
      -1px 1px 0 #000,
       1px 1px 0 #000;
  }

  .card:hover .card_title {
    transform: translateZ(50px);
  }`;

export default ThreeDCard;
