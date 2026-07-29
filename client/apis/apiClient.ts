import { fetchWeatherApi } from 'openmeteo'

const params = {
  latitude: [-36.8485, -41.2708, -41.2866],
  longitude: [174.7635, 173.284, 174.7756],
  current: ['temperature_2m', 'wind_speed_10m', 'wind_direction_10m', 'is_day'],
  timezone: 'Pacific/Auckland',
}
const url = 'https://api.open-meteo.com/v1/forecast'
const responses = await fetchWeatherApi(url, params)

for (const response of responses) {
  // Attributes for timezone and location
  const latitude = response.latitude()
  const longitude = response.longitude()
  const elevation = response.elevation()
  const timezone = response.timezone()
  const timezoneAbbreviation = response.timezoneAbbreviation()
  const utcOffsetSeconds = response.utcOffsetSeconds()

  console.log(
    `\nCoordinates: ${latitude}°N ${longitude}°E`,
    `\nElevation: ${elevation}m asl`,
    `\nTimezone: ${timezone} ${timezoneAbbreviation}`,
    `\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
  )

  const current = response.current()!

  // Note: The order of weather variables in the URL query and the indices below need to match!
  const weatherData = {
    current: {
      time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
      temperature_2m: current.variables(0)!.value(),
      wind_speed_10m: current.variables(1)!.value(),
      wind_direction_10m: current.variables(2)!.value(),
      is_day: current.variables(3)!.value(),
    },
  }

  // The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
  console.log(
    `\nCurrent time: ${weatherData.current.time}\n`,
    `\nCurrent temperature_2m: ${weatherData.current.temperature_2m}`,
    `\nCurrent wind_speed_10m: ${weatherData.current.wind_speed_10m}`,
    `\nCurrent wind_direction_10m: ${weatherData.current.wind_direction_10m}`,
    `\nCurrent is_day: ${weatherData.current.is_day}`,
  )
}
