import { Link } from 'react-router-dom'
import { Accordion, Button, Container } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function Faq({ items }) {
  return (
    <Accordion className="mb-5">
      {items.map((item, i) => (
        <Accordion.Item key={i} eventKey={String(i)}>
          <Accordion.Header>{item.q}</Accordion.Header>
          <Accordion.Body className="sh-muted">{item.a}</Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  )
}

export default function Help() {
  const { t } = useLanguage()

  return (
    <Container className="py-5" style={{ maxWidth: 820 }}>
      <h1 className="fw-bold mb-2">{t('help.title')}</h1>
      <p className="sh-muted fs-5 mb-5">{t('help.intro')}</p>

      <h2 className="h4 fw-bold mb-3">{t('help.seekers')}</h2>
      <Faq items={t('help.seekerFaq')} />

      <h2 className="h4 fw-bold mb-3">{t('help.hosts')}</h2>
      <Faq items={t('help.hostFaq')} />

      <div className="sh-type-card text-center">
        <p className="fw-semibold mb-3">{t('help.stillNeed')}</p>
        <Button as={Link} to="/contact" variant="primary">{t('help.contactUs')}</Button>
      </div>
    </Container>
  )
}
