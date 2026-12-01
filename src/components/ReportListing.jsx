import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Form } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useReports } from '../context/ReportsContext.jsx'

export const reasonKeys = ['scam', 'wrongInfo', 'offensive', 'other']

export default function ReportListing({ listing }) {
  const { t } = useLanguage()
  const { user } = useAuth()
  const { addReport } = useReports()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState(reasonKeys[0])
  const [sent, setSent] = useState(false)

  const onStart = () => {
    if (!user) {
      navigate('/login', { state: { from: `/listing/${listing.id}` } })
      return
    }
    setOpen(true)
  }

  const onSend = () => {
    addReport({ listingId: listing.id, reporterName: user.name, reason })
    setSent(true)
  }

  return (
    <div className="border-top pt-3 mt-3">
      {sent ? (
        <p className="sh-muted small mb-0">{t('report.thanks')}</p>
      ) : !open ? (
        <Button variant="outline-secondary" size="sm" className="w-100" onClick={onStart}>
          <i className="bi bi-flag me-1" aria-hidden="true" />
          {t('report.button')}
        </Button>
      ) : (
        <div className="d-grid gap-2">
          <Form.Label className="small fw-semibold sh-muted mb-0" htmlFor="reason">{t('report.why')}</Form.Label>
          <Form.Select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
            {reasonKeys.map((k) => (
              <option key={k} value={k}>{t(`report.reasons.${k}`)}</option>
            ))}
          </Form.Select>
          <div className="d-flex gap-2">
            <Button variant="primary" size="sm" onClick={onSend}>{t('report.send')}</Button>
            <Button variant="outline-secondary" size="sm" onClick={() => setOpen(false)}>{t('report.cancel')}</Button>
          </div>
        </div>
      )}
    </div>
  )
}
