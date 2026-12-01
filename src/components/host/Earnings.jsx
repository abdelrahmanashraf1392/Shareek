import { Col, Row, Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { bookingEarning, totalEarnings } from '../../utils/earnings.js'

export default function Earnings({ myBookings, myListings }) {
  const { t, pick, money } = useLanguage()

  const accepted = myBookings.filter((b) => b.status === 'accepted')
  const monthlyIncome = accepted.reduce((sum, b) => sum + b.rent, 0)

  if (accepted.length === 0) {
    return <p className="sh-muted text-center py-5">{t('host.earnings.empty')}</p>
  }

  return (
    <>
      <Row className="g-3 mb-4">
        <Col sm={6}>
          <div className="sh-stat">
            <div className="sh-muted small">{t('host.earnings.monthly')}</div>
            <div className="fs-3 fw-bold sh-primary-dark">{money(monthlyIncome)}</div>
          </div>
        </Col>
        <Col sm={6}>
          <div className="sh-stat">
            <div className="sh-muted small">{t('host.earnings.total')}</div>
            <div className="fs-3 fw-bold sh-primary-dark">{money(totalEarnings(myBookings))}</div>
          </div>
        </Col>
      </Row>

      <Table responsive className="align-middle bg-white">
        <thead>
          <tr>
            <th>{t('account.table.place')}</th>
            <th>{t('host.requests.seeker')}</th>
            <th>{t('account.table.stay')}</th>
            <th>{t('booking.rent')}</th>
            <th>{t('host.earnings.earned')}</th>
          </tr>
        </thead>
        <tbody>
          {accepted.map((b) => {
            const place = myListings.find((l) => l.id === b.listingId)
            return (
              <tr key={b.id}>
                <td>{place ? pick(place.title) : '-'}</td>
                <td>{b.userName}</td>
                <td>{t(`booking.months.m${b.months}`)}</td>
                <td>{money(b.rent)}</td>
                <td className="fw-semibold">{money(bookingEarning(b))}</td>
              </tr>
            )
          })}
        </tbody>
      </Table>

      <p className="sh-muted small">{t('host.earnings.note')}</p>
    </>
  )
}
