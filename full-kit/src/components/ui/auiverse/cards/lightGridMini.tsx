import React from 'react';
import styled from 'styled-components';
// import fitty from 'fitty';
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
interface LightGridProps {
    icon: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode>>;
    name?: string;
    description?: string;
    iconSet?: string;
  }
  const LightGrid: React.FC<LightGridProps> = ({ icon, name, iconSet, description }) => {
    const formalName = name?.replace(/([A-Z])/g, ' $1').trim()

    function trimLibFromName(str) {
      if (!str) {
        return ""; // Handle empty string input
      }
      const index = str.indexOf(" ");
      if (index === -1) {
        return ""; // Handle string with no spaces
      }
      return str.substring(index + 1);
    }

const trimmedFormalName = trimLibFromName(formalName);

    React.useEffect(() => {
      // fitty('.icon-name-display p', {
      ('.icon-name-display p', {
        minSize: 2,
        maxSize: 12,
        multiLine: false,
      });
    }, []);
  return (
    <StyledWrapper>
        <div className="dot" />
        
      <div>
        <svg style={{position: 'relative', width: 0, height: 0}}>
          <filter width="3000%" x="-1000%" height="3000%" y="-1000%" id="unopaq">
            <feColorMatrix values="1 0 0 0 0 
            0 1 0 0 0 
            0 0 1 0 0 
            0 0 0 3 0" />
          </filter>
        </svg>
        <div className="backdrop" />

        <HoverCard>
      <HoverCardTrigger>
        <button className="button group group-hover:z-2 group-focus:z-2">
        <div className="xl-dot hidden group xl:group-focus:block lg:group-focus:block md:group-focus:block sm:group-focus:block xs:xs-dot" />
          <div className="a l group group-hover:z-2 group-focus:z-2" />
          <div className="a r group group-hover:z-2 group-focus:z-2" />
          <div className="a t group group-hover:z-2 group-focus:z-2" />
          <div className="a b group group-hover:z-2 group-focus:z-2" />
          <div className="text-3xl ml-[9px] z-[49]">{icon}</div>
          {/* <div className="icon-name-display inline-block whitespace-nowrap ml-auto z-50 mt-0 text-[3px]"><p>{trimmedFormalName}</p></div>
          <div className="text-[6px] ml-auto z-50 text-zinc-600">{description}</div> */}
        </button>
      </HoverCardTrigger>
        <HoverCardContent className="z-[50]">
        <div className="icon-name-display ml-auto z-[51] inline-block whitespace-nowrap mt-0 text-md"><p>{trimmedFormalName}</p></div>
        <div className="text-[6px] ml-auto z-[51] text-zinc-600">{description}</div>
        </HoverCardContent>
      </HoverCard>
      </div>
    </StyledWrapper>
   
  );
}

const StyledWrapper = styled.div`

  .button {
    position: relative;
    cursor: pointer;
    border: none;
    width: 45px;
    height: 45px;
    background: #09090b;
    color: #fff;
}

  .text {
    position: relative;
    z-index: 1;
  }

  .button::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0;
    background: radial-gradient(
        circle at 50% 50%,
        #0000 0,
        #0000 20%,
        #111111aa 50%
      ),
      radial-gradient(ellipse 100% 100%, #fff, #fff0);
    background-size:
      3px 3px,
      auto auto;
    transition: 0.3s;
  }

  .button:hover::before {
    opacity: 0.3;
  }

  .a {
    pointer-events: none;
    position: absolute;
    --w: 2px;
    --t: -40px;
    --s: calc(var(--t) * -1);
    --e: calc(100% + var(--t));
    --g: #fff0, #fff3 var(--s), #fffa var(--s), #fff, #fffa var(--e),
      #fff3 var(--e), #fff0;
  }

  .a::before {
    content: "";
    position: absolute;
    inset: 0;
    background: inherit;
    filter: blur(4px) url(#unopaq);
    z-index: -2;
  }

  .a::after {
    content: "";
    position: absolute;
    inset: 0;
    background: inherit;
    filter: blur(10px) url(#unopaq);
    opacity: 0;
    z-index: -2;
    transition: 0.3s;
  }

  .button:hover .a::after {
    opacity: 1;
  }

  .l {
    left: -2px;
  }

  .r {
    right: -2px;
  }

  .l,
  .r {
    background: linear-gradient(var(--g));
    top: var(--t);
    bottom: var(--t);
    width: var(--w);
  }

  .t {
    top: -2px;
  }

  .b {
    bottom: -2px;
  }

  .t,
  .b {
    background: linear-gradient(90deg, var(--g));
    left: var(--t);
    right: var(--t);
    height: var(--w);
  }

  .backdrop {
    // background-image: url("/patterns/png/absurdity.png");
    // background-repeat: repeat;
    position: absolute;
    inset: -9900%;
    background: radial-gradient(
      circle at 50% 50%,
      #0000 0,
      #0000 20%,
      #0b0b0eaa 50%
    );
    background-size: 3px 3px;
    z-index: -1;
  }
    
//     .dot {
//     width: 5px;
//     aspect-ratio: 1;
//     position: absolute;
//     background-color: #fff;
//     box-shadow: 0 0 10px #ffffff;
//     border-radius: 100px;
//     z-index: 2;
//     right: 10%;
//     top: 10%;
//     animation: moveDot 6s linear infinite;
//   }

.xl-dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 10px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 0%;
    top: 0%;
    animation: moveXlDots 6s linear infinite;
  }

.lg-dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 10px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 0%;
    top: 0%;
    animation: moveLgDot 6s linear infinite;
  }

.md-dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 10px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 0%;
    top: 0%;
    animation: moveMdDot 6s linear infinite;
  }

  .sm-dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 10px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 0%;
    top: 0%;
    animation: moveSmDot 6s linear infinite;
  }

.xs-dot {
    width: 5px;
    aspect-ratio: 1;
    position: absolute;
    background-color: #fff;
    box-shadow: 0 0 10px #ffffff;
    border-radius: 100px;
    z-index: 2;
    right: 0%;
    top: 0%;
    animation: moveXsDot 6s linear infinite;
  }

  @keyframes moveDot {
    0%,
    100% {
      top: 10%;
      right: 10%;
    }
    25% {
      top: 10%;
      right: calc(100% - 70px);
    }
    50% {
      top: calc(100% - 60px);
      right: calc(100% - 70px);
    }
    75% {
      top: calc(100% - 60px);
      right: 10%;
    }
  }
@keyframes moveXlDots {
    0%,
    100% {
      top: -4px;
      right: -4px;
    }
    25% {
      top: -4px;
      right: 88px;
    }
    50% {
      top: 88px;
      right: 88px;
    }
    75% {
      top: 88px;
      right: -4px;
    }
  }

@keyframes moveXlDot {
    0%,
    100% {
      top: 6%;
      right: 22%;
    }
    25% {
      top: 6%;
      right: calc(100% - 43px);
    }
    50% {
      top: calc(100% - 16px);
      right: calc(100% - 43px);
    }
    75% {
      top: calc(100% - 16px);
      right: 22%;
    }
  }
    
  @keyframes moveLgDot {
    0%,
    100% {
      top: 5%;
      right: 20%;
    }
    25% {
      top: 5%;
      right: calc(100% - 45px);
    }
    50% {
      top: calc(100% - 15px);
      right: calc(100% - 45px);
    }
    75% {
      top: calc(100% - 15px);
      right: 20%;
    }
  }
    
  @keyframes moveMdDot {
    0%,
    100% {
      top: 5%;
      right: 20%;
    }
    25% {
      top: 5%;
      right: calc(100% - 45px);
    }
    50% {
      top: calc(100% - 15px);
      right: calc(100% - 45px);
    }
    75% {
      top: calc(100% - 15px);
      right: 20%;
    }
  }
     
  @keyframes moveSmDot {
    0%,
    100% {
      top: 5%;
      right: 20%;
    }
    25% {
      top: 5%;
      right: calc(100% - 45px);
    }
    50% {
      top: calc(100% - 15px);
      right: calc(100% - 45px);
    }
    75% {
      top: calc(100% - 15px);
      right: 20%;
    }
  }

  @keyframes moveXsDot {
    0%,
    100% {
      top: 5%;
      right: 20%;
    }
    25% {
      top: 5%;
      right: calc(100% - 45px);
    }
    50% {
      top: calc(100% - 15px);
      right: calc(100% - 45px);
    }
    75% {
      top: calc(100% - 15px);
      right: 20%;
    }
  }`;

export default LightGrid;
