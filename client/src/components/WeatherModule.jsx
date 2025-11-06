import React, { useState } from 'react'
import { getWeather } from '../services/api'

function WeatherModule() {
  const [city, setCity] = useState('Mumbai')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  async function fetchIt() {
    setError(null); setLoading(true)
    try {
      const d = await getWeather(city)
      setData(d)
    } catch (e) {
      setError(e.message)
      setData(null)
    } finally { setLoading(false) }
  }

  return (
    <div>
      <h2>Weather</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City name" />
        <button onClick={fetchIt}>Get</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
      {data && (
        <div style={{ marginTop: 12 }}>
          <strong>{data.city}</strong>
          <div>{data.tempC} °C — {data.description}</div>
        </div>
      )}
    </div>
  )
}

export default WeatherModule