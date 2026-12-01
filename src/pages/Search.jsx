import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Col, Container, Form, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import { kindKeys } from '../data/options.js'
import ListingCard from '../components/ListingCard.jsx'
import ListingsMap from '../components/ListingsMap.jsx'

export default function Search() {
  const { t } = useLanguage()
  const { activeListings } = useListings()
  const [params, setParams] = useSearchParams()

  const kind = params.get('kind') || ''
  const city = params.get('city') || ''
  const view = params.get('view') === 'map' ? 'map' : 'list'

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const q = city.trim().toLowerCase()
    return activeListings.filter((l) => {
      if (kind && l.kind !== kind) return false
      if (q && !`${l.area.en} ${l.area.ar}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [activeListings, kind, city])

  return (
    <Container className="py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h2 fw-bold mb-0">{t('search.title')}</h1>
        <div className="d-flex gap-2">
          <button type="button" className={`sh-filter ${view === 'list' ? 'is-on' : ''}`} onClick={() => update('view', '')}>
            <i className="bi bi-list-ul me-1" aria-hidden="true" />{t('search.viewList')}
          </button>
          <button type="button" className={`sh-filter ${view === 'map' ? 'is-on' : ''}`} onClick={() => update('view', 'map')}>
            <i className="bi bi-geo-alt me-1" aria-hidden="true" />{t('search.viewMap')}
          </button>
        </div>
      </div>

      <Row className="g-3 align-items-center mb-3">
        <Col md={4}>
          <Form.Control
            aria-label={t('search.cityPh')}
            placeholder={t('search.cityPh')}
            value={city}
            onChange={(e) => update('city', e.target.value)}
          />
        </Col>
        <Col md={8} className="d-flex flex-wrap gap-2">
          {['', ...kindKeys].map((k) => (
            <button
              key={k || 'all'}
              type="button"
              className={`sh-filter ${kind === k ? 'is-on' : ''}`}
              onClick={() => update('kind', k)}
            >
              {k ? t(`kinds.${k}`) : t('search.all')}
            </button>
          ))}
        </Col>
      </Row>

      <p className="sh-muted">{t('search.count', { n: results.length })}</p>

      {results.length === 0 && <p className="sh-muted py-5 text-center">{t('search.empty')}</p>}

      {results.length > 0 && view === 'map' && <ListingsMap listings={results} />}

      {results.length > 0 && view === 'list' && (
        <Row className="g-4">
          {results.map((l) => (
            <Col key={l.id} md={6} lg={4}><ListingCard listing={l} /></Col>
          ))}
        </Row>
      )}
    </Container>
  )
}
