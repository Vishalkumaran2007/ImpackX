import React, { useState, useMemo } from 'react'
import Downshift from 'downshift'
import cities from '../../../data/sample-cities.json'

export default function Controls({ city, setCity, params, setParams, onDrop, loading }) {
  const [query, setQuery] = useState('')
  const suggestions = useMemo(() => {
    if (!query) return cities.slice(0, 20)
    const q = query.toLowerCase()
    return cities.filter(c => (c.name + ' ' + c.country).toLowerCase().includes(q)).slice(0, 50)
  }, [query])

  return (
    <div>
      <label className="label">Impact Location</label>
      <Downshift
        onChange={selection => selection && setCity({ name: selection.name + ', ' + selection.country, lat: selection.lat, lon: selection.lon })}
        itemToString={item => (item ? item.name + ', ' + item.country : '')}
      >
        {({ getInputProps, getItemProps, isOpen, highlightedIndex, selectedItem }) => (
          <div>
            <input
              {...getInputProps({ placeholder: 'Search city...', value: query, onChange: e => setQuery(e.target.value) })}
              className="city-input"
              aria-label="Search city"
            />
            {isOpen && (
              <ul className="dropdown">
                {suggestions.map((item, index) => (
                  <li key={item.name + item.lat} {...getItemProps({ item })} className={highlightedIndex === index ? 'highlight' : ''}>
                    {item.name}, {item.country} ({item.lat.toFixed(2)}, {item.lon.toFixed(2)})
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Downshift>

      <div className="param">
        <label>Asteroid diameter (m)</label>
        <input type="range" min="1" max="2000" value={params.diameter} onChange={e => setParams(s => ({ ...s, diameter: Number(e.target.value) }))} />
        <input className="number" type="number" value={params.diameter} onChange={e => setParams(s => ({ ...s, diameter: Number(e.target.value) }))} />
      </div>

      <div className="param">
        <label>Velocity (m/s)</label>
        <input type="range" min="1000" max="35000" step="0.1" value={params.velocity} onChange={e => setParams(s => ({ ...s, velocity: Number(e.target.value) }))} />
        <input className="number" type="number" step="0.1" value={params.velocity} onChange={e => setParams(s => ({ ...s, velocity: Number(e.target.value) }))} />
      </div>

      <div className="param">
        <label>Impact angle (deg)</label>
        <input type="range" min="5" max="90" value={params.angle} onChange={e => setParams(s => ({ ...s, angle: Number(e.target.value) }))} />
        <input className="number" type="number" value={params.angle} onChange={e => setParams(s => ({ ...s, angle: Number(e.target.value) }))} />
      </div>

      <button className="drop-button" onClick={onDrop} aria-label="Drop asteroid" disabled={loading}>{loading ? 'Simulating…' : 'DROP'}</button>

      <div className="hint">Keyboard: tab through controls. Tooltips on hover explain terms.</div>
    </div>
  )
}