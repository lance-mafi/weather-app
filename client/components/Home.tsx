import { Link, Outlet } from 'react-router'

function Home() {
  return (
    <div>
      <h2>Choose a city</h2>
      <p>Select a location to view its current weather.</p>

      <Link to="/components/Auckland">Auckland</Link>
      <br />

      <Link to="/components/Wellington">Wellington</Link>
      <br />

      <Link to="/components/Nelson">Nelson</Link>

      <Outlet />
    </div>
  )
}

export default Home
