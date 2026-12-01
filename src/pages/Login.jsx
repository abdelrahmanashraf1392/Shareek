import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Container, Form } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { demoUsers } from '../data/users.js'
import { homeForRole, useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { t } = useLanguage()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('auth.errorFields')
      return
    }
    const res = login(email, password)
    if (!res.ok) {
      setError(res.reason === 'blocked' ? 'auth.errorBlocked' : 'auth.errorLogin')
      return
    }
    navigate(location.state?.from || homeForRole[res.user.role], { replace: true })
  }

  return (
    <Container className="py-5" style={{ maxWidth: 480 }}>
      <div className="sh-auth-card">
        <h1 className="h3 fw-bold mb-4">{t('auth.loginTitle')}</h1>
        {error && <Alert variant="danger" className="py-2">{t(error)}</Alert>}
        <Form onSubmit={onSubmit} noValidate>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>{t('auth.email')}</Form.Label>
            <Form.Control type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} autoComplete="email" />
          </Form.Group>
          <Form.Group className="mb-4" controlId="password">
            <Form.Label>{t('auth.password')}</Form.Label>
            <Form.Control type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError('') }} autoComplete="current-password" />
          </Form.Group>
          <Button type="submit" variant="primary" className="w-100">{t('auth.loginBtn')}</Button>
        </Form>
        <p className="text-center sh-muted mt-3 mb-0">
          {t('auth.noAccount')} <Link to="/register" className="sh-primary fw-semibold">{t('nav.signup')}</Link>
        </p>
      </div>

      <div className="sh-demo mt-4">
        <div className="fw-semibold small mb-2">{t('auth.demoTitle')}</div>
        <div className="d-flex flex-column gap-1">
          {demoUsers.map((u) => (
            <button
              key={u.id}
              type="button"
              className="sh-demo-row"
              onClick={() => { setEmail(u.email); setPassword(u.password); setError('') }}
            >
              <span>{u.email}</span>
              <span className="sh-chip">{t(`roles.${u.role}`)}</span>
            </button>
          ))}
        </div>
      </div>
    </Container>
  )
}
