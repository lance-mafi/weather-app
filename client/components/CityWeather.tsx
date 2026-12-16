import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchLocalWeather } from '../apis/api'
import cities from '../data/cities'

export default function CityWeather() {
  const { id } = useParams()

  const currentLocation = cities.find((city) => city.city === id)

  const {
    data: city,
    isPending,
    error,
  } = useQuery({
    queryKey: ['city', id],
    enabled: Boolean(currentLocation),
    queryFn: () => {
      if (!currentLocation) {
        throw new Error('City not found')
      }

      return fetchLocalWeather(
        Number(currentLocation!.lng),
        Number(currentLocation!.lat),
      )
    },
  })

  if (!currentLocation) {
    return <p>City not found</p>
  }

  if (isPending) {
    return (
      <div>
        <p>{'Loading.....'}</p>
      </div>
    )
  }

  if (error) return <p>{error.message}</p>

  return (
    <div>
      <h1>{`${id}`}</h1>

      <img
        className="city-image"
        src={`/Images/${currentLocation.image}`}
        alt={`${currentLocation.city} city view`}
      />

      <div className="weather-section">
        <h2>Weather Stats</h2>

        <div className="weather-card">
          <p>
            Current Temp: {city['current']['temperature_2m']}{' '}
            {city['current_units']['temperature_2m']}
          </p>
        </div>

        <div className="weather-card">
          <p>
            Wind Speed: {city['current']['wind_speed_10m']}{' '}
            {city['current_units']['wind_speed_10m']}
          </p>
        </div>

        <div className="weather-card">
          <p>Last Updated: {city['current']['time'].split('T')[1]}</p>
        </div>
      </div>
    </div>
  )
}
