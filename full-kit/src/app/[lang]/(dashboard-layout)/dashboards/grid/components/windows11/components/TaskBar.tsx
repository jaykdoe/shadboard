"use client"

import type React from "react"
import { useState } from "react"
// import WeatherWidget from "./WeatherWidget"
import SystemTray from "./SystemTray"
import StartButton from "./StartButton"
import SearchBar from "./SearchBar"
import FavoriteApps from "./FavoriteApps"
import StartMenu from "./StartMenu"
import { MorphingWeatherPopover } from "./morphing-weather-popover"
import { MorphingCalculatorPopover } from "./morphing-calculator-popover"
import WeatherWidget from '@/app/app/components/weather/v4/components/weather-widget';

// import{ AnimatedCalculatorIcon } from "@/app/dashboard/components/icons/animated-calculator-icon"
const TaskBar: React.FC = () => {
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false)

  const toggleStartMenu = () => {
    setIsStartMenuOpen(!isStartMenuOpen)
  }

  function handleWeatherChange(data: any) {
    console.log(data);
  }
  
  return (
    <div className="relative z-3">
      <div className="fixed bottom-0 left-0 right-0 flex items-center justify-between h-12 px-4 bg-gray-800 dark:bg-black/60 dark:hover:bg-black/80 dark:border-zinc-800 bg-opacity-70 backdrop-blur-md z-100">
        {/* <MorphingWeatherPopover /> */}
        <WeatherWidget/>
        <div className="flex items-center space-x-4">
          <StartButton onClick={toggleStartMenu} />
          <SearchBar />
          <FavoriteApps />
          <MorphingCalculatorPopover/>
        </div>
        <SystemTray />
      </div>
      {isStartMenuOpen && <StartMenu onClose={() => setIsStartMenuOpen(false)} />}
    </div>
  )
}

export default TaskBar

