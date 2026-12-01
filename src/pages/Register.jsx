import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { homeForRole, useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { t } = useLanguage()
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: location.state?.role === 'host' ? 'host' : 'seeker' })
  const [error, setError] = useState('')

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setError('')
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('auth.errorFields')
      return
    }
    const res = register(form)
    if (!res.ok) {
      setError('auth.errorExists')
      return
    }
    navigate(homeForRole[res.user.role], { replace: true })
  }

  return (
    <Container className="py-5" style={{ maxWidth: 480 }}>
      <div className="sh-auth-card">
        <h1 className="h3 fw-bold mb-4">{t('auth.registerTitle')}</h1>
        {error && <Alert variant="danger" className="py-2">{t(error)}</Alert>}
        <Form onSubmit={onSubmit} noValidate>
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>{t('auth.name')}</Form.Label>
            <Form.Control value={form.name} onChange={set('name')} autoComplete="name" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>{t('auth.email')}</Form.Label>
            <Form.Control type="email" value={form.email} onChange={set('email')} autoComplete="email" />
          </Form.Group>
          <Form.Group className="mb-3" controlId="password">
            <Form.Label>{t('auth.password')}</Form.Label>
            <Form.Control type="password" value={form.password} onChange={set('password')} autoComplete="new-password" />
          </Form.Group>
          <fieldset className="mb-4">
            <legend className="fs-6 fw-semibold">{t('auth.role')}</legend>
            <Form.Check type="radio" id="role-seeker" name="role" value="seeker" label={t('auth.roleSeeker')} checked={form.role === 'seeker'} onChange={set('role')} />
            <Form.Check type="radio" id="role-host" name="role" value="host" label={t('auth.roleHost')} checked={form.role === 'host'} onChange={set('role')} />
          </fieldset>
          <Button type="submit" variant="primary" className="w-100">{t('auth.registerBtn')}</Button>
        </Form>
        <p className="text-center sh-muted mt-3 mb-0">
          {t('auth.haveAccount')} <Link to="/login" className="sh-primary fw-semibold">{t('nav.login')}</Link>
        </p>
        <p className="sh-muted small text-center mt-3 mb-0">{t('auth.demoNote')}</p>
      </div>
    </Container>
  )
}
