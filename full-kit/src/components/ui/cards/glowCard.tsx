import React from 'react';
import styled from 'styled-components';

interface GlowCardProps {
    icon: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode>>;
    name?: string;
    description?: string;
    iconSet?: string;
  }
  
  const GlowCard: React.FC<GlowCardProps> = ({ icon, name, iconSet, description }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="card2 group">
            <span id="icon1" className="absolute z-1  top-[30px] left-[30px] text-rose-500 text-6xl stroke-3 stroke-accent group-hover:animate-wiggle hover:text-white transition-all delay-500 duration-500 ease-in-out">
            {icon}
            </span>
            <span id="icon2" className="absolute z-2 top-[30px] left-[30px] text-white text-6xl stroke-3 stroke-accent group-hover:animate-wiggle hover:text-rose-500 transition-all delay-100 duration-500 ease-in-out">
            {icon}
            </span>
            <span>{name}</span>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
   width: 100px;
   height: 100px;
   background-image: linear-gradient(163deg, #00ff75 0%, #3700ff 100%);
   border-radius: 20px;
   transition: all .3s;
  }

  .card2 {
   width: 100px;
   height: 100px;
   background-color: #1a1a1a;
   border-radius:;
   transition: all .2s;
  }

  .card2:hover {
   transform: scale(0.98);
   border-radius: 20px;
  }

#icon1:hover {
  -webkit-mask-image: linear-gradient(transparent, black);
  mask-image: linear-gradient(transparent, black))
}

  #icon2:hover {
  -webkit-mask-image: linear-gradient(black, transparent);
  mask-image: linear-gradient(black, transparent);
  }

  .card:hover {
   box-shadow: 0px 0px 30px 1px rgba(0, 255, 117, 0.30);
  }`;

export default GlowCard;
