import { Link } from 'react-router-dom'
import { Col, Container, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { hostEntry, useAuth } from '../context/AuthContext.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const hostLink = hostEntry(user)

  return (
    <footer className="bg-white border-top mt-auto">
      <Container className="py-5">
        <Row className="gy-4">
          <Col md={5}>
            <div className="fw-bold fs-5 mb-2">{t('brand')}</div>
            <p className="sh-muted mb-0">{t('footer.tagline')}</p>
          </Col>
          <Col xs={6} md={2}>
            <div className="fw-bold mb-2">{t('footer.explore')}</div>
            <ul className="list-unstyled sh-muted mb-0 d-grid gap-2">
              <li><Link to="/search" className="sh-muted text-decoration-none">{t('footer.browse')}</Link></li>
              <li><Link to="/quiz" className="sh-muted text-decoration-none">{t('footer.quiz')}</Link></li>
            </ul>
          </Col>
          {hostLink && (
            <Col xs={6} md={2}>
              <div className="fw-bold mb-2">{t('footer.hosts')}</div>
              <ul className="list-unstyled sh-muted mb-0 d-grid gap-2">
                <li><Link to={hostLink.to} state={hostLink.state} className="sh-muted text-decoration-none">{t('footer.listPlace')}</Link></li>
                <li><Link to="/help" className="sh-muted text-decoration-none">{t('footer.guide')}</Link></li>
              </ul>
            </Col>
          )}
          <Col xs={12} md={3}>
            <div className="fw-bold mb-2">{t('footer.support')}</div>
            <ul className="list-unstyled sh-muted mb-0 d-grid gap-2">
              <li><Link to="/help" className="sh-muted text-decoration-none">{t('footer.help')}</Link></li>
              <li><Link to="/contact" className="sh-muted text-decoration-none">{t('footer.contact')}</Link></li>
            </ul>
          </Col>
        </Row>
        <hr />
        <small className="sh-muted">{t('footer.rights')}</small>
      </Container>
    </footer>
  )
}
