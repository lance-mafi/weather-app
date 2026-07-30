import request from 'superagent'


export  async function fetchLocalWeather(long: number, lat: number){
  const res = await request.get(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,wind_speed_10m,wind_direction_10m,is_day&timezone=Pacific%2FAuckland`
  )

  return res.body
}

console.log(fetchLocalWeather(174.7635,-36.8485))