import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'

import App from './components/App'
import Home from './components/Home'

// Waiting on pr
// import import CityWeather from './components/CityWeather.tsx'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} />

    {/* Waiting on pr */}
    {/* <Route path"/components/:id" element={<CityWeather />}> */}
  </Route>,
)

const router = createBrowserRouter(routes)

export default router
