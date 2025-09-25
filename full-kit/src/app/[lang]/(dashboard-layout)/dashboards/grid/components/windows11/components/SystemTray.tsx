"use client"

import React, { useState, useEffect} from "react"
import { Volume2, Wifi, Battery } from "lucide-react"
import { AnimatedChargingIcon } from "@/app/dashboard/components/icons/animated-charging-battery-simple"
import { MorphingBatteryPopover } from "./morphing-battery-popover"
import { MorphingWifiPopover } from "./morphing-wifi-network-popover"
import AnimatedWifiIcon from "@/app/dashboard/components/icons/animated-wifi-icon"
const SystemTray: React.FC = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timerId = setInterval(updateClock, 1000 * 60); // Update every minute
    return () => clearInterval(timerId);
  }, []);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <div className="flex items-center space-x-4 text-white">
      <div className="flex items-center space-x-2">
        <Volume2 className="h-5 w-5" />
        <MorphingWifiPopover />
        {/* <Wifi className="h-5 w-5" />
        <AnimatedWifiIcon /> */}
        {/* <AnimatedChargingIcon className="h-12 w-12" /> */}
        <MorphingBatteryPopover />
      </div>
      <div>
        <span>{time}</span>
        <span className="ml-2">{currentDate}</span>
      </div>
    </div>
  )
}

export default SystemTray

