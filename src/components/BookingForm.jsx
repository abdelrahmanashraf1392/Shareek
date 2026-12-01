import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Form } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useBookings } from '../context/BookingsContext.jsx'

const MONTH_OPTIONS = [3, 6, 12]

export default function BookingForm({ listing }) {
  const { t, money } = useLanguage()
  const { user } = useAuth()
  const { addBooking } = useBookings()
  const navigate = useNavigate()

  const [moveIn, setMoveIn] = useState('')
  const [months, setMonths] = useState(6)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const today = new Date().toLocaleDateString('en-CA')
  const rent = listing.price
  const deposit = listing.price

  const onSubmit = (e) => {
    e.preventDefault()

    if (!user) {
      navigate('/login', { state: { from: `/listing/${listing.id}` } })
      return
    }
    if (user.role !== 'seeker') {
      setError('booking.errorRole')
      return
    }
    if (!moveIn || moveIn < today) {
      setError('booking.errorDate')
      return
    }

    addBooking({ listingId: listing.id, userId: user.id, userName: user.name, moveIn, months, rent, deposit })
    setSent(true)
  }

  if (sent) {
    return (
      <Alert variant="success" className="mb-0">
        <p className="fw-semibold mb-2">{t('booking.success')}</p>
        <Link to="/account" className="fw-semibold">{t('booking.viewBookings')}</Link>
      </Alert>
    )
  }

  return (
    <Form onSubmit={onSubmit} noValidate>
      {error && <Alert variant="danger" className="py-2">{t(error)}</Alert>}

      <Form.Group className="mb-3" controlId="moveIn">
        <Form.Label className="small fw-semibold sh-muted">{t('booking.moveIn')}</Form.Label>
        <Form.Control type="date" min={today} value={moveIn} onChange={(e) => { setMoveIn(e.target.value); setError('') }} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="months">
        <Form.Label className="small fw-semibold sh-muted">{t('booking.stay')}</Form.Label>
        <Form.Select value={months} onChange={(e) => setMonths(Number(e.target.value))}>
          {MONTH_OPTIONS.map((m) => (
            <option key={m} value={m}>{t(`booking.months.m${m}`)}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Button type="submit" variant="accent" size="lg" className="w-100">
        {user ? t('booking.request') : t('booking.loginToBook')}
      </Button>
      <p className="sh-muted small text-center mt-2">{t('booking.note')}</p>

      <div className="border-top pt-3 d-grid gap-2">
        <div className="d-flex justify-content-between"><span className="sh-muted">{t('booking.rent')}</span><span className="fw-semibold">{money(rent)}</span></div>
        <div className="d-flex justify-content-between"><span className="sh-muted">{t('booking.deposit')}</span><span className="fw-semibold">{money(deposit)}</span></div>
        <div className="d-flex justify-content-between border-top pt-2"><span className="fw-bold">{t('booking.due')}</span><span className="fw-bold">{money(rent + deposit)}</span></div>
      </div>
    </Form>
  )
}
