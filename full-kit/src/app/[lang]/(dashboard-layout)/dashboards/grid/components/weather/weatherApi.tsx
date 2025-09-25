export interface WeatherData {
  location: string
  temperature: number
  condition: string
  description: string
  humidity: number
  windSpeed: number
  pressure: number
  visibility: number
  uvIndex?: number
  forecast: ForecastDay[]
}

export interface ForecastDay {
  date: string
  high: number
  low: number
  condition: string
  description: string
  precipitation: number
}

export interface Coordinates {
  lat: number
  lon: number
}

export type WeatherProvider = "openweather" | "google"

export class WeatherService {
  private openWeatherApiKey: string
  private googleApiKey: string

  constructor(openWeatherKey: string, googleKey: string) {
    this.openWeatherApiKey = openWeatherKey
    this.googleApiKey = googleKey
  }

  async getCurrentPosition(): Promise<Coordinates> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported"))
        return
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          })
        },
        (error) => reject(error),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
      )
    })
  }

  async geocodeLocation(location: string): Promise<Coordinates> {
    // Using OpenWeatherMap's geocoding API
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${this.openWeatherApiKey}`,
    )

    if (!response.ok) {
      throw new Error("Failed to geocode location")
    }

    const data = await response.json()
    if (data.length === 0) {
      throw new Error("Location not found")
    }

    return {
      lat: data[0].lat,
      lon: data[0].lon,
    }
  }

  async getWeatherData(coords: Coordinates, provider: WeatherProvider): Promise<WeatherData> {
    if (provider === "openweather") {
      return this.getOpenWeatherData(coords)
    } else {
      return this.getGoogleWeatherData(coords)
    }
  }

  private async getOpenWeatherData(coords: Coordinates): Promise<WeatherData> {
    const [currentResponse, forecastResponse] = await Promise.all([
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${this.openWeatherApiKey}&units=metric`,
      ),
      fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${coords.lat}&lon=${coords.lon}&appid=${this.openWeatherApiKey}&units=metric`,
      ),
    ])

    if (!currentResponse.ok || !forecastResponse.ok) {
      throw new Error("Failed to fetch weather data")
    }

    const current = await currentResponse.json()
    const forecast = await forecastResponse.json()

    // Process forecast data (group by day)
    const forecastDays: ForecastDay[] = []
    const dailyData: { [key: string]: any[] } = {}

    forecast.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000).toDateString()
      if (!dailyData[date]) {
        dailyData[date] = []
      }
      dailyData[date].push(item)
    })

    Object.entries(dailyData)
      .slice(0, 5)
      .forEach(([date, items]) => {
        const temps = items.map((item) => item.main.temp)
        const conditions = items.map((item) => item.weather[0])
        const precipitation = items.reduce((sum, item) => sum + (item.rain?.["3h"] || 0), 0)

        forecastDays.push({
          date,
          high: Math.max(...temps),
          low: Math.min(...temps),
          condition: conditions[0].main,
          description: conditions[0].description,
          precipitation,
        })
      })

    return {
      location: `${current.name}, ${current.sys.country}`,
      temperature: Math.round(current.main.temp),
      condition: current.weather[0].main,
      description: current.weather[0].description,
      humidity: current.main.humidity,
      windSpeed: current.wind.speed,
      pressure: current.main.pressure,
      visibility: current.visibility / 1000,
      uvIndex: undefined, // Not available in free tier
      forecast: forecastDays,
    }
  }

  private async getGoogleWeatherData(coords: Coordinates): Promise<WeatherData> {
    // Note: Google doesn't have a direct weather API, but we can simulate it
    // In a real implementation, you might use Google's Places API + another weather service
    // For now, we'll return mock data that follows the same structure

    return {
      location: `Location (${coords.lat.toFixed(2)}, ${coords.lon.toFixed(2)})`,
      temperature: Math.round(Math.random() * 30 + 5),
      condition: "Clear",
      description: "clear sky",
      humidity: Math.round(Math.random() * 40 + 30),
      windSpeed: Math.random() * 10 + 2,
      pressure: Math.round(Math.random() * 50 + 1000),
      visibility: Math.round(Math.random() * 5 + 5),
      uvIndex: Math.round(Math.random() * 10),
      forecast: Array.from({ length: 5 }, (_, i) => ({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toDateString(),
        high: Math.round(Math.random() * 30 + 10),
        low: Math.round(Math.random() * 15 + 5),
        condition: ["Clear", "Clouds", "Rain"][Math.floor(Math.random() * 3)],
        description: "weather condition",
        precipitation: Math.random() * 5,
      })),
    }
  }
}
