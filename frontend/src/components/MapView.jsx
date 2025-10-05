import React from 'react'
import { MapContainer, TileLayer, Circle, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

export default function MapView({ city, zones }) {
  const center = city ? [city.lat, city.lon] : [0, 0]

  return (
    <MapContainer center={center} zoom={6} style={{ height: '100%', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {city && <Marker position={[city.lat, city.lon]}><Popup>{city.name}</Popup></Marker>}

      {zones && (
        <>
          <Circle center={[zones.lat, zones.lon]} radius={zones.radii_m.seismic} pathOptions={{ color: '#6b7280', fillColor: '#c7c7c7', weight: 1, fillOpacity: 0.15 }} />
          <Circle center={[zones.lat, zones.lon]} radius={zones.radii_m.blast} pathOptions={{ color: '#ef4444', fillColor: '#fca5a5', weight: 1, fillOpacity: 0.25 }} />
          <Circle center={[zones.lat, zones.lon]} radius={zones.radii_m.thermal} pathOptions={{ color: '#f59e0b', fillColor: '#fde68a', weight: 1, fillOpacity: 0.2 }} />
        </>
      )}
    </MapContainer>
  )
}