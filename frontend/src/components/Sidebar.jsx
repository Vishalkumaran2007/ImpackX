import React from 'react'

export default function Sidebar({ zones }) {
  if (!zones) return <div className="sidebar">No simulation yet — adjust parameters and press DROP.</div>
  return (
    <div className="sidebar">
      <h3>Impact Summary</h3>
      <p><strong>Location:</strong> {zones.lat.toFixed(4)}, {zones.lon.toFixed(4)}</p>
      <p><strong>Diameter:</strong> {zones.diameter_m} m</p>
      <p><strong>Velocity:</strong> {zones.velocity_m_s.toFixed(1)} m/s</p>
      <p><strong>Energy:</strong> {(zones.energy_joules / 1e15).toFixed(3)} x10^15 J ({zones.energy_tnt_tons.toFixed(2)} tons TNT)</p>

      <hr />
      <h4>Zones (km)</h4>
      <ul>
        <li><strong>Blast Radius:</strong> {(zones.radii_m.blast / 1000).toFixed(2)} km — immediate structural destruction and lethal overpressure.</li>
        <li><strong>Thermal Effects Zone:</strong> {(zones.radii_m.thermal / 1000).toFixed(2)} km — intense heat, widespread fires and burns.</li>
        <li><strong>Seismic Impact Zone:</strong> {(zones.radii_m.seismic / 1000).toFixed(2)} km — earthquake-like ground motion causing structural damage.</li>
      </ul>

      <hr />
      <div>
        <strong>Notes</strong>
        <p className="small">Models are simplified and for educational/demo use only. Real impact modeling requires atmospheric entry, fragmentation, crater mechanics, local geology and more.</p>
      </div>
    </div>
  )
}