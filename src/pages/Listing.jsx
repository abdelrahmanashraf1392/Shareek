import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Col, Container, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import BookingForm from '../components/BookingForm.jsx'
import { photoStyle } from '../utils/images.js'
import ReportListing from '../components/ReportListing.jsx'
import ListingsMap from '../components/ListingsMap.jsx'

export default function Listing() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, pick, lang } = useLanguage()
  const { user } = useAuth()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { activeListings } = useListings()
  const [photoIndex, setPhotoIndex] = useState(0)

  const listing = activeListings.find((l) => l.id === id)

  if (!listing) {
    return (
      <Container className="py-5 text-center">
        <p className="sh-muted fs-5">{t('listing.notFound')}</p>
        <Button as={Link} to="/search" variant="primary">{t('listing.backToSearch')}</Button>
      </Container>
    )
  }

  const price = listing.price.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')
  const images = listing.images || []
  const canSave = !user || user.role === 'seeker'
  const saved = user ? isFavorite(user.id, listing.id) : false

  const onSave = () => {
    if (!user) {
      navigate('/login', { state: { from: `/listing/${listing.id}` } })
      return
    }
    toggleFavorite(user.id, listing.id)
  }

  return (
    <Container className="py-4">
      <Link to="/search" className="sh-muted text-decoration-none small">
        <i className="bi bi-arrow-left me-1 sh-flip" aria-hidden="true" />
        {t('listing.backToSearch')}
      </Link>

      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mt-3">
        <div>
          <h1 className="fw-bold mb-1">{pick(listing.title)}</h1>
          <p className="sh-muted fs-5">{t(`kinds.${listing.kind}`)} · {pick(listing.area)}</p>
        </div>
        {canSave && (
          <Button variant="outline-secondary" onClick={onSave}>
            <i className={`bi ${saved ? 'bi-heart-fill' : 'bi-heart'} me-1`} aria-hidden="true" />
            {saved ? t('listing.saved') : t('listing.save')}
          </Button>
        )}
      </div>

      <div className={`sh-gallery ${images.length > 1 ? 'mb-2' : 'mb-4'}`} style={photoStyle(listing, photoIndex)} />
      {images.length > 1 && (
        <div className="d-flex gap-2 mb-4">
          {images.map((src, i) => (
            <button
              key={i}
              type="button"
              className={`sh-thumb ${i === photoIndex ? 'is-on' : ''}`}
              style={{ backgroundImage: `url("${src}")` }}
              onClick={() => setPhotoIndex(i)}
              aria-label={`${t('listing.photo')} ${i + 1}`}
            />
          ))}
        </div>
      )}

      <Row className="g-5">
        <Col lg={8}>
          <h2 className="h4 fw-bold">{t('listing.about')}</h2>
          <p className="sh-muted fs-5 mb-4">{pick(listing.description)}</p>

          <h2 className="h4 fw-bold">{t('listing.offers')}</h2>
          <Row className="g-3 mb-4">
            {listing.amenities.map((a) => (
              <Col key={a} xs={6}>
                <i className="bi bi-check-lg sh-primary me-2" aria-hidden="true" />
                {t(`amenities.${a}`)}
              </Col>
            ))}
          </Row>

          <h2 className="h4 fw-bold">{t('listing.location')}</h2>
          <ListingsMap listings={[listing]} height={300} />
        </Col>

        <Col lg={4}>
          <div className="sh-booking">
            <div className="mb-3">
              <span className="sh-price fs-3">{price} {t('common.egp')}</span>{' '}
              <span className="sh-muted">{t('common.perMonth')}</span>
            </div>
            <BookingForm listing={listing} />
            {canSave && <ReportListing listing={listing} />}
          </div>
        </Col>
      </Row>
    </Container>
  )
}
