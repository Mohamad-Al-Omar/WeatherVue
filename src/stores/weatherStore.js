import { defineStore } from 'pinia'
import axios from 'axios'

export const useWeatherStore = defineStore('weather', {
    state: () => ({
        currentWeather: null,
        forecast: null,
        locationInfo: null,
        citySuggestions: [],
        loading: false,
        error: null,
        lat: 51.505, // Default loc
        lon: -0.09,
        units: 'metric',
    }),
    actions: {
        async updateLocation(lat, lon) {
            this.lat = lat
            this.lon = lon
            await Promise.all([
                this.fetchWeather(lat, lon),
                this.fetchLocationName(lat, lon)
            ])
        },
        async fetchWeather(lat, lon) {
            this.loading = true
            this.error = null
            try {
                // Open-Meteo API (Free, No Key)
                // Fetch current weather + standard variables + daily forecast
                const url = `https://api.open-meteo.com/v1/forecast`
                const res = await axios.get(url, {
                    params: {
                        latitude: lat,
                        longitude: lon,
                        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m',
                        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,sunset,sunrise',
                        timezone: 'auto'
                    }
                })

                const current = res.data.current
                const daily = res.data.daily

                // Map WMO code to human readable + icon
                const weatherInfo = this.getWeatherInfo(current.weather_code, current.is_day)

                // Normalize data for UI
                this.currentWeather = {
                    temp: current.temperature_2m,
                    feels_like: current.apparent_temperature,
                    humidity: current.relative_humidity_2m,
                    wind_speed: current.wind_speed_10m,
                    pressure: current.surface_pressure,
                    description: weatherInfo.description,
                    icon: weatherInfo.icon,
                    is_day: current.is_day
                }

                // Process Forecast
                if (daily && daily.time) {
                    this.forecast = daily.time.map((date, index) => {
                        const info = this.getWeatherInfo(daily.weather_code[index], 1) // Provide 1 for Day icon generic
                        return {
                            date: date,
                            maxTemp: daily.temperature_2m_max[index],
                            minTemp: daily.temperature_2m_min[index],
                            precip: daily.precipitation_sum[index],
                            icon: info.icon,
                            description: info.description,
                            sunrise: daily.sunrise[index],
                            sunset: daily.sunset[index]
                        }
                    })
                }

            } catch (err) {
                console.error("Weather API Error", err)
                this.error = "Failed to fetch weather data. Please try again."
            } finally {
                this.loading = false
            }
        },
        getWeatherInfo(code, isDay) {
            // WMO Weather interpretation codes (WW)
            const codes = {
                0: { description: 'Clear sky', icon: isDay ? 'mdi-weather-sunny' : 'mdi-weather-night' },
                1: { description: 'Mainly clear', icon: isDay ? 'mdi-weather-partly-cloudy' : 'mdi-weather-night-partly-cloudy' },
                2: { description: 'Partly cloudy', icon: 'mdi-weather-partly-cloudy' },
                3: { description: 'Overcast', icon: 'mdi-weather-cloudy' },
                45: { description: 'Fog', icon: 'mdi-weather-fog' },
                48: { description: 'Depositing rime fog', icon: 'mdi-weather-fog' },
                51: { description: 'Light drizzle', icon: 'mdi-weather-partly-rainy' },
                53: { description: 'Moderate drizzle', icon: 'mdi-weather-rainy' },
                55: { description: 'Dense drizzle', icon: 'mdi-weather-rainy' },
                61: { description: 'Slight rain', icon: 'mdi-weather-rainy' },
                63: { description: 'Moderate rain', icon: 'mdi-weather-pouring' },
                65: { description: 'Heavy rain', icon: 'mdi-weather-pouring' },
                71: { description: 'Slight snow', icon: 'mdi-weather-snowy' },
                73: { description: 'Moderate snow', icon: 'mdi-weather-snowy' },
                75: { description: 'Heavy snow', icon: 'mdi-weather-snowy-heavy' },
                95: { description: 'Thunderstorm', icon: 'mdi-weather-lightning' },
            }
            return codes[code] || { description: 'Unknown', icon: 'mdi-weather-cloudy' }
        },
        async fetchLocationName(lat, lon) {
            try {
                const res = await axios.get(`https://nominatim.openstreetmap.org/reverse`, {
                    params: { lat, lon, format: 'json' }
                })
                this.locationInfo = res.data
            } catch (err) {
                console.error("Geocoding error", err)
            }
        },
        async searchLocation(query) {
            if (!query) return
            this.loading = true
            try {
                const res = await axios.get('https://nominatim.openstreetmap.org/search', {
                    params: { q: query, format: 'json', limit: 1 }
                })
                if (res.data && res.data.length > 0) {
                    const { lat, lon } = res.data[0]
                    await this.updateLocation(parseFloat(lat), parseFloat(lon))
                } else {
                    this.error = "Location not found"
                }
            } catch (err) {
                this.error = "Search failed"
            } finally {
                this.loading = false
            }
        },
        async searchCitySuggestions(query) {
            if (!query || query.length < 3) {
                this.citySuggestions = []
                return
            }
            try {
                const res = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
                    params: { name: query, count: 5, language: 'en', format: 'json' }
                })
                this.citySuggestions = res.data.results || []
            } catch (err) {
                console.error("Autocomplete Error", err)
            }
        }
    }
})
