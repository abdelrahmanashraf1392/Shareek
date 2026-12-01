import { Link } from 'react-router-dom'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const CAIRO = [30.0444, 31.2357]

function priceIcon(price, lang) {
  const text = price.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')
  return L.divIcon({
    className: 'sh-map-pin-wrap',
    html: `<span class="sh-map-pin">${text}</span>`,
    iconSize: [76, 30],
    iconAnchor: [38, 15],
  })
}

export default function ListingsMap({ listings, height = 560 }) {
  const { t, pick, lang } = useLanguage()

  const single = listings.length === 1
  const center = single ? [listings[0].lat, listings[0].lng] : CAIRO
  const zoom = single ? 14 : 11
  const bounds = listings.length > 1 ? L.latLngBounds(listings.map((l) => [l.lat, l.lng])) : undefined

  const mapKey = listings.map((l) => l.id).join('-')

  return (
    <div className="sh-map" style={{ height }}>
      <MapContainer
        key={mapKey}
        center={center}
        zoom={zoom}
        bounds={bounds}
        boundsOptions={{ padding: [40, 40] }}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {listings.map((l) => (
          <Marker key={l.id} position={[l.lat, l.lng]} icon={priceIcon(l.price, lang)}>
            <Popup>
              <div className="fw-bold">{pick(l.title)}</div>
              <div className="mb-1">{pick(l.area)}</div>
              <Link to={`/listing/${l.id}`}>{t('map.view')}</Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
