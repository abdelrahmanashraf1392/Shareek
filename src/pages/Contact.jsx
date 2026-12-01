import { useState } from 'react'
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'

export default function Contact() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const [messages, setMessages] = useLocalStorage('shareek-messages', [])
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', message: '' })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setError('')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('contact.errorFields')
      return
    }
    if (!form.email.includes('@')) {
      setError('contact.errorEmail')
      return
    }
    setMessages([...messages, { id: `m${Date.now()}`, ...form, createdAt: new Date().toISOString() }])
    setSent(true)
  }

  return (
    <Container className="py-5">
      <h1 className="fw-bold mb-2">{t('contact.title')}</h1>
      <p className="sh-muted fs-5 mb-5">{t('contact.intro')}</p>

      <Row className="g-5">
        <Col lg={7}>
          {sent ? (
            <Alert variant="success">{t('contact.success')}</Alert>
          ) : (
            <Form onSubmit={onSubmit} noValidate className="sh-auth-card">
              {error && <Alert variant="danger" className="py-2">{t(error)}</Alert>}
              <Form.Group className="mb-3" controlId="contactName">
                <Form.Label>{t('contact.name')}</Form.Label>
                <Form.Control value={form.name} onChange={set('name')} autoComplete="name" />
              </Form.Group>
              <Form.Group className="mb-3" controlId="contactEmail">
                <Form.Label>{t('contact.email')}</Form.Label>
                <Form.Control type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </Form.Group>
              <Form.Group className="mb-4" controlId="contactMessage">
                <Form.Label>{t('contact.message')}</Form.Label>
                <Form.Control as="textarea" rows={5} value={form.message} onChange={set('message')} />
              </Form.Group>
              <Button type="submit" variant="primary">{t('contact.send')}</Button>
              <p className="sh-muted small mt-3 mb-0">{t('contact.note')}</p>
            </Form>
          )}
        </Col>

        <Col lg={5}>
          <div className="sh-type-card">
            <h2 className="h5 fw-bold mb-3">{t('contact.infoTitle')}</h2>
            <p className="mb-2"><i className="bi bi-envelope me-2 sh-primary" aria-hidden="true" />support@shareek.test</p>
            <p className="mb-0"><i className="bi bi-geo-alt me-2 sh-primary" aria-hidden="true" />{t('contact.city')}</p>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
