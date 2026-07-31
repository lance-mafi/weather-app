import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router'

import App from './components/App'
import Home from './components/Home'
import CityWeather from './components/CityWeather'

const routes = createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route path="/" element={<Home />}>
      <Route path="components/:id" element={<CityWeather />} />
    </Route>
  </Route>,
)

const router = createBrowserRouter(routes)

export default router
