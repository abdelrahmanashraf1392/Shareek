import { useState } from 'react'
import { Alert, Button, Col, Form, Row } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useListings } from '../../context/ListingsContext.jsx'
import { amenityKeys, areas, kindKeys } from '../../data/options.js'
import { MAX_PHOTOS, shrinkImage } from '../../utils/images.js'
import LocationPicker from './LocationPicker.jsx'

const tones = ['#CFE6E3', '#F7DFA8']

export default function AddListingForm({ onAdded }) {
  const { t, pick } = useLanguage()
  const { user } = useAuth()
  const { addListing } = useListings()

  const [form, setForm] = useState({
    titleAr: '',
    titleEn: '',
    descAr: '',
    descEn: '',
    kind: 'room',
    areaId: areas[0].id,
    price: '',
    amenities: [],
  })
  const [position, setPosition] = useState({ lat: areas[0].lat, lng: areas[0].lng })
  const [photos, setPhotos] = useState([])
  const [error, setError] = useState('')

  const selectedArea = areas.find((a) => a.id === form.areaId)

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setError('')
  }

  const onAreaChange = (e) => {
    const area = areas.find((a) => a.id === e.target.value)
    setForm({ ...form, areaId: area.id })
    setPosition({ lat: area.lat, lng: area.lng })
  }

  const toggleAmenity = (key) => {
    const has = form.amenities.includes(key)
    setForm({ ...form, amenities: has ? form.amenities.filter((a) => a !== key) : [...form.amenities, key] })
  }

  const onPickPhotos = async (e) => {
    const files = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'))
    e.target.value = ''
    if (files.length === 0) {
      setError('host.form.errorPhoto')
      return
    }
    try {
      const small = await Promise.all(files.slice(0, MAX_PHOTOS - photos.length).map(shrinkImage))
      setPhotos((list) => [...list, ...small].slice(0, MAX_PHOTOS))
      setError('')
    } catch {
      setError('host.form.errorPhoto')
    }
  }

  const removePhoto = (index) => setPhotos(photos.filter((_, i) => i !== index))

  const onSubmit = (e) => {
    e.preventDefault()

    const titleAr = form.titleAr.trim()
    const titleEn = form.titleEn.trim()
    const descAr = form.descAr.trim()
    const descEn = form.descEn.trim()

    if (!titleAr && !titleEn) {
      setError('host.form.errorTitle')
      return
    }
    if (!(Number(form.price) > 0)) {
      setError('host.form.errorPrice')
      return
    }

    const area = areas.find((a) => a.id === form.areaId)

    addListing({
      ownerId: user.id,
      kind: form.kind,
      tone: tones[Math.floor(Math.random() * tones.length)],
      price: Number(form.price),
      lat: position.lat,
      lng: position.lng,
      title: { en: titleEn || titleAr, ar: titleAr || titleEn },
      area: area.label,
      description: { en: descEn || descAr, ar: descAr || descEn },
      amenities: form.amenities,
      images: photos,
    })
    onAdded()
  }

  return (
    <Form onSubmit={onSubmit} noValidate className="sh-auth-card" style={{ maxWidth: 760 }}>
      {error && <Alert variant="danger" className="py-2">{t(error)}</Alert>}

      <Row className="g-3 mb-3">
        <Col md={6}>
          <Form.Group controlId="titleAr">
            <Form.Label>{t('host.form.titleAr')}</Form.Label>
            <Form.Control value={form.titleAr} onChange={set('titleAr')} />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="titleEn">
            <Form.Label>{t('host.form.titleEn')}</Form.Label>
            <Form.Control value={form.titleEn} onChange={set('titleEn')} />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="descAr">
            <Form.Label>{t('host.form.descAr')}</Form.Label>
            <Form.Control as="textarea" rows={3} value={form.descAr} onChange={set('descAr')} />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="descEn">
            <Form.Label>{t('host.form.descEn')}</Form.Label>
            <Form.Control as="textarea" rows={3} value={form.descEn} onChange={set('descEn')} />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="kind">
            <Form.Label>{t('host.form.kind')}</Form.Label>
            <Form.Select value={form.kind} onChange={set('kind')}>
              {kindKeys.map((k) => <option key={k} value={k}>{t(`kinds.${k}`)}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="areaId">
            <Form.Label>{t('host.form.area')}</Form.Label>
            <Form.Select value={form.areaId} onChange={onAreaChange}>
              {areas.map((a) => <option key={a.id} value={a.id}>{pick(a.label)}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="price">
            <Form.Label>{t('host.form.price')}</Form.Label>
            <Form.Control type="number" min="1" value={form.price} onChange={set('price')} />
          </Form.Group>
        </Col>
      </Row>

      <fieldset className="mb-4">
        <legend className="fs-6 fw-semibold">{t('host.form.location')}</legend>
        <p className="sh-muted small mb-2">{t('host.form.locationHint')}</p>
        <LocationPicker
          key={form.areaId}
          center={[selectedArea.lat, selectedArea.lng]}
          position={position}
          onChange={(lat, lng) => setPosition({ lat, lng })}
        />
      </fieldset>

      <fieldset className="mb-4">
        <legend className="fs-6 fw-semibold">{t('host.form.amenities')}</legend>
        <Row className="g-2">
          {amenityKeys.map((a) => (
            <Col key={a} xs={6} md={3}>
              <Form.Check
                type="checkbox"
                id={`amenity-${a}`}
                label={t(`amenities.${a}`)}
                checked={form.amenities.includes(a)}
                onChange={() => toggleAmenity(a)}
              />
            </Col>
          ))}
        </Row>
      </fieldset>

      <fieldset className="mb-4">
        <legend className="fs-6 fw-semibold">{t('host.form.photos')}</legend>
        <p className="sh-muted small mb-2">{t('host.form.photosHint', { n: MAX_PHOTOS })}</p>
        <Form.Control
          type="file"
          accept="image/*"
          multiple
          onChange={onPickPhotos}
          disabled={photos.length >= MAX_PHOTOS}
          aria-label={t('host.form.photos')}
        />
        {photos.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mt-3">
            {photos.map((src, i) => (
              <div key={i} className="sh-preview">
                <img src={src} alt="" />
                <button type="button" onClick={() => removePhoto(i)} aria-label={t('host.form.removePhoto')}>
                  <i className="bi bi-x-lg" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </fieldset>

      <Button type="submit" variant="primary">{t('host.form.submit')}</Button>
    </Form>
  )
}
