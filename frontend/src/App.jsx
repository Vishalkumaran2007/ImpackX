import React, { useState, useEffect } from 'react'
import Controls from './components/Controls'
import MapView from './components/MapView'
import Sidebar from './components/Sidebar'
import axios from 'axios'

export default function App() {
  const [city, setCity] = useState(null)
  const [params, setParams] = useState({ diameter: 50, velocity: 15000, angle: 45 })
  const [zones, setZones] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // default city if none
    setCity({ name: 'New Delhi, IN', lat: 28.6139, lon: 77.2090 })
  }, [])

  const runImpact = async () => {
    setLoading(true)
    try {
      const resp = await axios.post('http://localhost:4000/api/impact', {
        diameter: params.diameter,
        velocity: params.velocity,
        angle: params.angle
      })
      setZones({ ...resp.data, lat: city.lat, lon: city.lon })
    } catch (e) {
      alert('Error running simulation — is the backend running on port 4000?')
    }
    setLoading(false)
  }

  return (
    <div className="app-root">
      <header className="app-header">Asteroid Impact Simulator</header>
      <div className="main-grid">
        <aside className="controls-area">
          <Controls city={city} setCity={setCity} params={params} setParams={setParams} onDrop={runImpact} loading={loading} />
        </aside>
        <main className="map-area">
          <MapView city={city} zones={zones} />
        </main>
        <aside className="sidebar-area">
          <Sidebar zones={zones} />
        </aside>
      </div>
      <footer className="app-footer">Accessible • Responsive • Physics‑based estimates</footer>
    </div>
  )
}