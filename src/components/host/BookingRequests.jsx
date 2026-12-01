import { Button, Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useBookings } from '../../context/BookingsContext.jsx'
import StatusBadge from '../StatusBadge.jsx'

export default function BookingRequests({ myBookings, myListings }) {
  const { t, pick, money, date } = useLanguage()
  const { setStatus } = useBookings()

  if (myBookings.length === 0) {
    return <p className="sh-muted text-center py-5">{t('host.requests.empty')}</p>
  }

  const newestFirst = [...myBookings].reverse()

  return (
    <Table responsive className="align-middle bg-white">
      <thead>
        <tr>
          <th>{t('account.table.place')}</th>
          <th>{t('host.requests.seeker')}</th>
          <th>{t('account.table.moveIn')}</th>
          <th>{t('account.table.stay')}</th>
          <th>{t('booking.rent')}</th>
          <th>{t('account.table.status')}</th>
          <th>{t('host.requests.actions')}</th>
        </tr>
      </thead>
      <tbody>
        {newestFirst.map((b) => {
          const place = myListings.find((l) => l.id === b.listingId)
          return (
            <tr key={b.id}>
              <td>{place ? pick(place.title) : '-'}</td>
              <td>{b.userName}</td>
              <td>{date(b.moveIn)}</td>
              <td>{t(`booking.months.m${b.months}`)}</td>
              <td>{money(b.rent)}</td>
              <td><StatusBadge status={b.status} /></td>
              <td>
                {b.status === 'pending' && (
                  <div className="d-flex gap-2">
                    <Button size="sm" variant="primary" onClick={() => setStatus(b.id, 'accepted')}>
                      {t('host.requests.accept')}
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => setStatus(b.id, 'rejected')}>
                      {t('host.requests.reject')}
                    </Button>
                  </div>
                )}
              </td>
            </tr>
          )
        })}
      </tbody>
    </Table>
  )
}
