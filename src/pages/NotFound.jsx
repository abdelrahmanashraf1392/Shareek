import { Link } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <Container className="py-5 text-center">
      <h1 className="display-4 fw-bold">404</h1>
      <p className="fs-4">{t('notFound.title')}</p>
      <p className="sh-muted">{t('notFound.desc')}</p>
      <Button as={Link} to="/" variant="primary">{t('notFound.home')}</Button>
    </Container>
  )
}
