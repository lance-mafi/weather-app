import { Link, Outlet } from 'react-router'

function App() {
  return (
    <div className="app">
      <h1>WeatherBytes</h1>
      <Link to="/" className="home-link">
        Home
      </Link>
      <Outlet />
    </div>
  )
}

export default App
