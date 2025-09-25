"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MapPin,
  Droplets,
  Wind,
  Eye,
  Gauge,
  Sun,
  Cloud,
  CloudRain,
  Snowflake,
  Zap,
  Settings,
  X,
  Loader2,
} from "lucide-react"
import { WeatherService, type WeatherData, type WeatherProvider, type Coordinates } from "@/lib/weather-apis"
import { mapWeatherCondition, getThemeFromWeather, type WeatherCondition } from "@/lib/weather-conditions"
import FormatSwitch from "./uiverse/glow-switch"
import Switch from "./uiverse/degree-conversion-switch"
import Card from "./uiverse/3d-hover-card"
// import { local, env } from 'next';

// interface LocalEnv {
//   NEXT_PUBLIC_OPENWEATHER_API_KEY: string | unknown;
//   NEXT_PUBLIC_GOOGLE_API_KEY: string | unknown;
// }

interface WeatherWidgetProps {
  onWeatherChange?: (condition: WeatherCondition) => void
  onThemeChange?: (theme: "day" | "night" | "sunrise" | "sunset") => void
}

export default function WeatherWidget({ onWeatherChange, onThemeChange }: WeatherWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isCelsius, setIsCelsius] = useState(true)
  const [format, setFormat] = useState<"celsius" | "fahrenheit">("fahrenheit")
  //conversion formulas
  const celsiusToFahrenheit = (celsius: number): number => (celsius * 9) / 5 + 32
  const fahrenheitToCelsius = (fahrenheit: number): number => ((fahrenheit - 32) * 5) / 9

  // Settings
  const [provider, setProvider] = useState<WeatherProvider>("openweather")
  const [location, setLocation] = useState("")
  const [useGeolocation, setUseGeolocation] = useState(true)

  // API keys (in a real app, these would be environment variables)
  const weatherService = new WeatherService(
    process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY || "demo-key",
    process.env.NEXT_PUBLIC_GOOGLE_API_KEY || "demo-key",
  )

  const fetchWeatherData = async () => {
    setLoading(true)
    setError(null)

    try {
      let coords: Coordinates

      if (useGeolocation) {
        coords = await weatherService.getCurrentPosition()
      } else {
        if (!location.trim()) {
          throw new Error("Please enter a location")
        }
        coords = await weatherService.geocodeLocation(location)
      }

      const data = await weatherService.getWeatherData(coords, provider)
      setWeatherData(data)

      // Update theme based on weather
      const isNight = new Date().getHours() < 6 || new Date().getHours() > 20
      const condition = mapWeatherCondition(data.condition, data.description, data.temperature, data.windSpeed, isNight)
      const theme = getThemeFromWeather(condition)

      onWeatherChange?.(condition)
      onThemeChange?.(theme)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch weather data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Auto-fetch weather on component mount if geolocation is enabled
    if (useGeolocation) {
      fetchWeatherData()
    }
  }, [])

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "clear":
        return <Sun className="w-6 h-6 text-yellow-500" />
      case "clouds":
        return <Cloud className="w-6 h-6 text-gray-500" />
      case "rain":
      case "drizzle":
        return <CloudRain className="w-6 h-6 text-blue-500" />
      case "snow":
        return <Snowflake className="w-6 h-6 text-blue-200" />
      case "thunderstorm":
        return <Zap className="w-6 h-6 text-yellow-600" />
      default:
        return <Sun className="w-6 h-6 text-yellow-500" />
    }
  }

  return (
    <div className="relative z-20">
      {/* Main Weather Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center transition-all duration-300 border rounded-full shadow-lg w-14 h-14 bg-white/50 backdrop-blur-md border-white/30 hover:bg-white/70"
        aria-label="Weather information"
      >
        {loading ? (
          <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
        ) : weatherData ? (
          getWeatherIcon(weatherData.condition)
        ) : (
          <Cloud className="w-6 h-6 text-gray-500" />
        )}
      </button>

      {/* Weather Widget Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute p-4 transform -translate-x-1/2 border border-2 shadow-xl top-16 left-1/2 bg-white/20 backdrop-blur-md border-white/40 rounded-xl border-white/30 w-80"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Weather</h3>
              {/* <Switch checked={isCelsius} onChange={setFormat(isCelsius==true ? "celsius" : "fahrenheit")} /> */}
              <div className="flex gap-2">
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="p-1 transition-colors rounded-lg hover:bg-white/50"
                >
                  <Settings className="w-4 h-4 text-gray-600" />
                </button>
                <button onClick={() => setIsOpen(false)} className="p-1 transition-colors rounded-lg hover:bg-white/50">
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 mb-4 bg-red-100 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
                <button onClick={fetchWeatherData} className="mt-2 text-sm text-red-600 underline hover:text-red-800">
                  Try again
                </button>
              </div>
            )}

            {weatherData && (
              <div className="space-y-4">
                {/* Current Weather */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{weatherData.location}</span>
                  </div>
                  <div className="flex items-center justify-center gap-4 mb-2">
                    {getWeatherIcon(weatherData.condition)}
                    <span className="text-3xl font-bold text-gray-800">{isCelsius == true ? weatherData.temperature : celsiusToFahrenheit(weatherData.temperature)}°{isCelsius == true ? 'C' : 'F'}</span>
                  </div>
                  <p className="text-sm text-gray-600 capitalize">{weatherData.description}</p>
                </div>

                {/* Weather Details */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span className="text-gray-600">Humidity: {weatherData.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">Wind: {weatherData.windSpeed.toFixed(1)} m/s</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-600">Pressure: {weatherData.pressure} hPa</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-green-500" />
                    <span className="text-gray-600">Visibility: {weatherData.visibility} km</span>
                  </div>
                </div>

                {/* Forecast */}
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-gray-700">5-Day Forecast</h4>
                  <div className="space-y-2">
                    {weatherData.forecast.slice(0, 3).map((day, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">
                          {new Date(day.date).toLocaleDateString("en", { weekday: "short" })}
                        </span>
                        <div className="flex items-center gap-2">
                          {getWeatherIcon(day.condition)}
                          <span className="font-medium text-zinc-950">
                            {Math.round(day.high)}° / {Math.round(day.low)}°
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {!weatherData && !loading && (
              <div className="py-8 text-center">
                <Cloud className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="mb-4 text-gray-600">No weather data available</p>
                <button
                  onClick={fetchWeatherData}
                  className="px-4 py-2 text-white transition-colors bg-blue-500 rounded-lg hover:bg-blue-600"
                >
                  Get Weather
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={() => setIsSettingsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-96 max-w-[90vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Weather Settings</h3>
                <button onClick={() => setIsSettingsOpen(false)} className="p-1 rounded-lg hover:bg-gray-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Provider Selection */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Weather Provider</label>
                  <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value as WeatherProvider)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="openweather">OpenWeatherMap</option>
                    <option value="google">Google Weather</option>
                  </select>
                </div>

                {/* Location Method */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Location Method</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={useGeolocation}
                        onChange={() => setUseGeolocation(true)}
                        className="mr-2"
                      />
                      Use my current location
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        checked={!useGeolocation}
                        onChange={() => setUseGeolocation(false)}
                        className="mr-2"
                      />
                      Enter location manually
                    </label>
                  </div>
                </div>

                {/* Manual Location Input */}
                {!useGeolocation && (
                  <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                      Location (City, Country or Coordinates)
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., London, UK or 51.5074,-0.1278"
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}

                {/* Apply Button */}
                <button
                  onClick={() => {
                    setIsSettingsOpen(false)
                    fetchWeatherData()
                  }}
                  className="w-full py-2 text-white transition-colors bg-blue-500 rounded-lg hover:bg-blue-600"
                >
                  Apply Settings
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
