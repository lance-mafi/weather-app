import { Outlet } from 'react-router'

function App() {
  return (
    <div className="app">
      <h1>WeatherBytes</h1>
      <Outlet />
    </div>
  )
}

export default App
