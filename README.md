# Weather App

A weather application built with React and TypeScript during Dev Academy Aotearoa. Users can select a city and view its current temperature, wind speed, and weather update time alongside a city image.

This repository preserves the original team project and includes further improvements for my developer portfolio.

## Features

- City navigation to view weather for different locations.
- Current weather data from Open-Meteo.
- City images and styled weather cards.
- Loading and error messages while retrieving weather.
- A Home button to return from a city weather page.

## Technologies

- React and TypeScript
- React Router
- TanStack Query
- SuperAgent
- Open-Meteo API
- CSS
- Vite

## Getting Started

Clone the repository and install its dependencies:

```bash
git clone https://github.com/lance-mafi/weather-app.git
cd weather-app
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually http://localhost:5173.

The weather request shown in this project does not require an API key. An internet connection is required to retrieve weather data.

## Available Commands

| Command         | Purpose                      |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm test`      | Start Vitest                 |
| `npm run lint`  | Check the code with ESLint   |

## How It Works

1. The user selects a city.
2. React Router provides the city identifier from the URL.
3. The app finds the city's coordinates in its local city data.
4. TanStack Query calls a function that requests weather from Open-Meteo using SuperAgent.
5. The City Weather component displays the returned temperature, wind speed, and update time.

Weather times are requested using the Pacific/Auckland timezone.

## My Contributions

My main contributions to the original team project were:

- Creating the City Weather component.
- Building the Home component (`Home.tsx`).
- Writing CSS for the application.

For this portfolio version, I also added a Home navigation button and styled it to match the city navigation buttons.

## Credits

Originally built collaboratively by Sam, Josh and myself (Lance) during Dev Academy Aotearoa, using a Dev Academy starter template.

Weather data is provided by [Open-Meteo](https://open-meteo.com/).
