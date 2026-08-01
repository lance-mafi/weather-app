import { Link, Outlet } from 'react-router'

function Home() {
  return (
    <div className="home-page">
      <h2>Choose a city</h2>
      <p>Select a city to see the latest weather conditions.</p>

      <Link className="city-link" to="/components/Auckland">
        Auckland
      </Link>

      <Link className="city-link" to="/components/Wellington">
        Wellington
      </Link>

      <Link className="city-link" to="/components/Nelson">
        Nelson
      </Link>

      <Outlet />
    </div>
  )
}

export default Home
