import { fetchWeatherApi } from "openmeteo";

const params = {
    latitude: [-36.8485, -41.2708, -41.2866],
    longitude: [174.7635, 173.284, 174.7756],
    current: ["temperature_2m", "wind_speed_10m", "wind_direction_10m", "is_day"],
    timezone: "Pacific/Auckland",
};
const url = "https://api.open-meteo.com/v1/forecast";
const responses = await fetchWeatherApi(url, params);

console.log(responses)