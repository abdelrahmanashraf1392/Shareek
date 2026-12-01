import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const pinIcon = L.divIcon({
  className: 'sh-map-pin-wrap',
  html: '<i class="bi bi-geo-alt-fill sh-pick-pin"></i>',
  iconSize: [34, 34],
  iconAnchor: [17, 34],
})

function ClickToPlace({ onChange }) {
  useMapEvents({ click: (e) => onChange(e.latlng.lat, e.latlng.lng) })
  return null
}

export default function LocationPicker({ center, position, onChange }) {
  return (
    <div className="sh-map" style={{ height: 300 }}>
      <MapContainer center={center} zoom={14} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <ClickToPlace onChange={onChange} />
        <Marker
          position={[position.lat, position.lng]}
          icon={pinIcon}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const { lat, lng } = e.target.getLatLng()
              onChange(lat, lng)
            },
          }}
        />
      </MapContainer>
    </div>
  )
}
