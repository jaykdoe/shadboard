import type React from "react"
import { Cloud, Sun } from "lucide-react"

const WeatherWidget: React.FC = () => {
  return (
    <div className="flex items-center space-x-2 text-white">
      <Sun className="h-5 w-5" />
      <span>72°F</span>
      <Cloud className="h-5 w-5" />
      <span>Partly Cloudy</span>
    </div>
  )
}

export default WeatherWidget

