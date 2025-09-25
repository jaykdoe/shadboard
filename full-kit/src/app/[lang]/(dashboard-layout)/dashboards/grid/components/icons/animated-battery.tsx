import styled from "styled-components";

export function EmptyBattery() {
    return (
        <StyledDiv>
        <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="battery battery__icon lucide lucide-battery-icon lucide-battery">
    <rect
        className="battery__edge battery__empty_edge"
        width="16"
        height="10"
        x="2"
        y="7"
        rx="2"
        ry="2"
    />
    <line
        className="battery__pos battery__empty_Pos"
        x1="22"
        x2="22"
        y1="11"
        y2="13"
    />
    </svg>
    </StyledDiv>
    )
}

export function ChargingBattery() {
    return (
        <StyledDiv>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="battery battery__icon lucide lucide-battery-charging-icon lucide-battery-charging"
    >
    <path
        className="battery__edge battery__charging_top_edge"
        d="M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2"
    />
    <path
        className="battery__edge battery__charging_bottom_edge"
        d="M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1"
    />
    <path
        className="battery__bolt battery__charging_bolt"
        d="m11 7-3 5h4l-3 5"
    />
    <line
        className="battery__pos battery__charging_bottom_pos"
        x1="22"
        x2="22"
        y1="11"
        y2="13"
    />
    </svg>
    </StyledDiv>
    )
}

export function BatterySingleBar() {
    return (
        <StyledDiv>
    <svg xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="battery battery__icon lucide lucide-battery-low-icon lucide-battery-low"
    >
    <rect
        className="battery__edge battery__charging_single_bar_edge"
        width="16"
        height="10"
        x="2"
        y="7"
        rx="2"
        ry="2"
    />
    <line
        className="battery__pos battery__charging_single_pos"
        x1="22"
        x2="22"
        y1="11"
        y2="13"
    />
    <line
        className="battery__bar battery__charging_single_bar_bar"
        x1="6"
        x2="6"
        y1="11"
        y2="13"
    />
    </svg>
    </StyledDiv>
    )
}

export function BatteryDoubleBar() {
    return (
        <StyledDiv>
    <svg xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="battery battery__icon lucide lucide-battery-medium-icon lucide-battery-medium"
    >
    <rect
        className="battery__edge battery__charging_double_bar_edge"
        width="16"
        height="10"
        x="2"
        y="7"
        rx="2"
        ry="2"
    />
    <line
        className="battery__pos battery__charging_double_bar_pos"
        x1="22"
        x2="22"
        y1="11"
        y2="13"
    />
    <line
        className="battery__bar battery__charging_double_bar_2"
        x1="6"
        x2="6"
        y1="11"
        y2="13"
    />
    <line
        className="battery__bar battery__charging_double_bar_1"
        x1="10"
        x2="10"
        y1="11"
        y2="13"
    />
    </svg>
    </StyledDiv>
    )
}

export function BatteryFull() {
    return (
        <StyledDiv>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="battery battery__icon lucide lucide-battery-full-icon lucide-battery-full"
    >
    <rect
        className="battery__edge battery__charging_full_edge"
        width="16"
        height="10"
        x="2"
        y="7"
        rx="2"
        ry="2"
    />
    <line
        className="battery__pos battery__charging_full_bar_pos"
        x1="22"
        x2="22"
        y1="11"
        y2="13"
    />
    <line
        className="battery__bar battery__charging_full_bar_3"
        x1="6"
        x2="6"
        y1="11"
        y2="13"
    />
    <line
        className="battery__bar battery__charging_full_bar_2"
        x1="10"
        x2="10"
        y1="11"
        y2="13"
    />
    <line
        className="battery__bar battery__charging_full_bar_1"
        x1="14"
        x2="14"
        y1="11"
        y2="13"
    />
    </svg>
    </StyledDiv>
    )
}

export default function BatteryAnimatedIcon() {
    return (
        <StyledDiv>
    <div>
        <span className="battery absolute opacity-0 transition-all duration-[1s] delay-0 ease-in-out animate-[fill_battery_6s_ease-in-out_infinite]">
        <EmptyBattery />
        </span>
        <span className="battery absolute opacity-0 transition-all duration-[1s] delay-[800ms] ease-in-out animate-[fill_battery_6s_ease-in-out_infinite]">
        <ChargingBattery />
        </span>
        <span className="battery absolute opacity-0 transition-all duration-[1s] delay-[1.6s] ease-in-out animate-[fill_battery_6s_ease-in-out_infinite]">
        <BatterySingleBar />
        </span>
        <span className="battery absolute opacity-0 transition-all duration-[1s] delay-[2.4s] ease-in-out animate-[fill_battery_6s_ease-in-out_infinite]">
        <BatteryDoubleBar />
        </span>
        <span className="battery absolute opacity-0 transition-all duration-[1s] delay-[3.2s] ease-in-out animate-[fill_battery_6s_ease-in-out_infinite]">
        <BatteryFull />
        </span>
    </div>
    </StyledDiv>
    )
}

export const StyledDiv = styled.div`
// Colors
#10b981: #10b981;
#fff: #fff;

// Misc
cubic-bezier(0.650, 0.000, 0.450, 1.000): cubic-bezier(0.650, 0.000, 0.450, 1.000);

.battery {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: block;
  stroke-width: 6;
  stroke: #10b981;
  stroke-miterlimit: 10;
  box-shadow: inset 0px 0px 0px #10b981;
  animation: fill-battery .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
}

.battery__edge{
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 2;
  stroke-miterlimit: 10;
  stroke: currentColor;
  fill: #000000E6;
  animation: stroke-edge .6s cubic-bezier(0.650, 0.000, 0.450, 1.000) forwards;
}

.battery__bar {
  transform-origin: 50% 50%;
  stroke:#10b981;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke-edge .3s cubic-bezier(0.650, 0.000, 0.450, 1.000) .8s forwards;
}

.battery__bolt {
  transform-origin: 50% 50%;
  stroke:#10b981;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: stroke-edge .3s cubic-bezier(0.650, 0.000, 0.450, 1.000) .8s forwards;
}

@keyframes stroke-edge {
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes scale-checkmark {
  0%, 100% {
    transform: none;
  }
  50% {
    transform: scale3d(1.1, 1.1, 1);
  }
}

@keyframes fill_battery {
0% {
    opacity: 1;
    box-shadow: inset 0px 0px 0px 30px #10b981;
  }
50% {
    opacity: 1;
    box-shadow: inset 0px 0px 0px 30px #10b981;
  }
  100% {
    opacity: 1;
    box-shadow: inset 0px 0px 0px 30px #10b981;
  }
}

@keyframes battery_charge {

  0% {
    opacity: 0;
    transform: translateX(0);
  }
  50% {
    opacity: 1;
    transform: translateX(100%);
  }
  100% {
    opacity: 0;
    transform: translateX(100%);
  }
}

@keyframes battery_charge_is_easer {

  0% {
    opacity: 0;
    transform: translateX(0);
  }
  50% {
    opacity: 1;
    transform: translateX(100%);
  }
  100% {
    opacity: 1;
    transform: translateX(100%);    
  }
}

// @keyframes fill-battery {
//   0% {
//     opacity: 0;
//     box-shadow: inset 0px 0px 0px 0px #10b981;
//     transform: translateX(0);
//   }
//   50% {
//     opacity: 1;
//     box-shadow: inset 0px 0px 0px 30px #10b981;
//     transform: translateX(0);
//   }
//   100% {
//     opacity: 0;
//     box-shadow: inset 0px 0px 0px 30px #10b981;
//     transform: translateX(0);
//   }

}
`;