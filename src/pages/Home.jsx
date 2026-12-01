import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import { hostEntry, useAuth } from '../context/AuthContext.jsx'
import { kindKeys } from '../data/options.js'
import ListingCard from '../components/ListingCard.jsx'

const habitKeys = ['sleep', 'study', 'clean', 'smoke']

export default function Home() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const hostLink = hostEntry(user)
  const navigate = useNavigate()
  const { activeListings } = useListings()
  const [where, setWhere] = useState('')

  const onSearch = (e) => {
    e.preventDefault()
    navigate(where.trim() ? `/search?city=${encodeURIComponent(where.trim())}` : '/search')
  }

  return (
    <>
      <section>
        <Container className="py-5">
          <Row className="align-items-center gy-5">
            <Col lg={7}>
              <span className="sh-badge">{t('home.badge')}</span>
              <h1 className="sh-hero-title my-4">{t('home.title')}</h1>
              <p className="fs-5 sh-muted mb-4" style={{ maxWidth: 540 }}>{t('home.subtitle')}</p>

              <Form onSubmit={onSearch} className="sh-searchbox">
                <Row className="g-3 align-items-end">
                  <Col md={4}>
                    <Form.Label htmlFor="where" className="small fw-semibold sh-muted">{t('home.where')}</Form.Label>
                    <Form.Control id="where" value={where} onChange={(e) => setWhere(e.target.value)} placeholder={t('home.wherePh')} />
                  </Col>
                  <Col md={3}>
                    <Form.Label htmlFor="movein" className="small fw-semibold sh-muted">{t('home.movein')}</Form.Label>
                    <Form.Control id="movein" placeholder={t('home.moveinPh')} />
                  </Col>
                  <Col md={3}>
                    <Form.Label htmlFor="budget" className="small fw-semibold sh-muted">{t('home.budget')}</Form.Label>
                    <Form.Control id="budget" placeholder={t('home.budgetPh')} />
                  </Col>
                  <Col md={2} className="d-grid">
                    <Button type="submit" variant="accent">
                      <i className="bi bi-search me-1" aria-hidden="true" />
                      {t('home.search')}
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>

            <Col lg={5}>
              <div className="sh-hero-art">
                <div className="sh-match-card">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="sh-avatar">{t('home.matchName').charAt(0)}</span>
                    <div>
                      <div className="fw-bold">{t('home.matchName')}</div>
                      <small className="sh-muted">{t('home.matchRole')}</small>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between small fw-semibold mb-2">
                    <span className="sh-muted">{t('home.matchScore')}</span>
                    <span className="sh-primary-dark">92%</span>
                  </div>
                  <div className="sh-bar"><div className="sh-bar-fill" style={{ width: '92%' }} /></div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="bg-white border-top border-bottom">
        <Container className="py-5">
          <h2 className="fw-bold">{t('home.typesTitle')}</h2>
          <p className="sh-muted mb-4">{t('home.typesSubtitle')}</p>
          <Row className="g-3">
            {kindKeys.map((k) => (
              <Col key={k} sm={6} lg={3}>
                <Link to={`/search?kind=${k}`} className="sh-type-card d-flex flex-column gap-2 text-decoration-none h-100">
                  <span className="sh-type-mark">{t(`kinds.${k}`).charAt(0)}</span>
                  <span className="fw-bold fs-5 sh-text">{t(`kinds.${k}`)}</span>
                  <span className="sh-muted">{t(`home.types.${k}`)}</span>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section>
        <Container className="py-5">
          <h2 className="fw-bold mb-4">{t('home.howTitle')}</h2>
          <Row className="g-3">
            {['s1', 's2', 's3'].map((s, i) => (
              <Col key={s} md={4}>
                <div className="sh-step h-100">
                  <span className="sh-step-n">{i + 1}</span>
                  <div className="fw-bold fs-5 my-2">{t(`home.steps.${s}.title`)}</div>
                  <div className="sh-muted">{t(`home.steps.${s}.desc`)}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="sh-band">
        <Container className="py-5">
          <Row className="align-items-center gy-4">
            <Col lg={6}>
              <h2 className="fw-bold text-white">{t('home.matchTitle')}</h2>
              <p className="sh-band-text fs-5">{t('home.matchDesc')}</p>
              <Button as={Link} to="/quiz" variant="accent" size="lg">{t('home.matchCta')}</Button>
            </Col>
            <Col lg={6}>
              <Row className="g-3">
                {habitKeys.map((k) => (
                  <Col key={k} xs={6}>
                    <div className="sh-band-card h-100">
                      <div className="fw-bold text-white">{t(`home.habits.${k}.name`)}</div>
                      <small className="sh-band-text">{t(`home.habits.${k}.desc`)}</small>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <Container className="py-5">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
            <h2 className="fw-bold mb-0">{t('home.featuredTitle')}</h2>
            <Link to="/search" className="fw-semibold text-decoration-none sh-primary">{t('home.seeAll')}</Link>
          </div>
          <Row className="g-4">
            {activeListings.slice(0, 3).map((l) => (
              <Col key={l.id} md={6} lg={4}><ListingCard listing={l} /></Col>
            ))}
          </Row>
        </Container>
      </section>

      <section>
        <Container className="pb-5">
          <div className="sh-host-cta d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div style={{ maxWidth: 620 }}>
              <h2 className="fw-bold text-white">{t('home.hostTitle')}</h2>
              <p className="mb-0 sh-band-text">{t('home.hostDesc')}</p>
            </div>
            {hostLink && (
              <Button as={Link} to={hostLink.to} state={hostLink.state} variant="accent" size="lg">{t('nav.listPlace')}</Button>
            )}
          </div>
        </Container>
      </section>
    </>
  )
}
