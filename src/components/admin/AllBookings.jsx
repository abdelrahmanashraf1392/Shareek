import { Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useListings } from '../../context/ListingsContext.jsx'
import { useBookings } from '../../context/BookingsContext.jsx'
import StatusBadge from '../StatusBadge.jsx'

export default function AllBookings() {
  const { t, pick, money, date } = useLanguage()
  const { listings } = useListings()
  const { bookings } = useBookings()

  if (bookings.length === 0) return <p className="sh-muted text-center py-5">{t('admin.bookings.empty')}</p>

  const newestFirst = [...bookings].reverse()

  return (
    <Table responsive className="align-middle bg-white">
      <thead>
        <tr>
          <th>{t('account.table.place')}</th>
          <th>{t('host.requests.seeker')}</th>
          <th>{t('account.table.moveIn')}</th>
          <th>{t('account.table.due')}</th>
          <th>{t('account.table.status')}</th>
        </tr>
      </thead>
      <tbody>
        {newestFirst.map((b) => {
          const place = listings.find((l) => l.id === b.listingId)
          return (
            <tr key={b.id}>
              <td>{place ? pick(place.title) : '-'}</td>
              <td>{b.userName}</td>
              <td>{date(b.moveIn)}</td>
              <td>{money(b.rent + b.deposit)}</td>
              <td><StatusBadge status={b.status} /></td>
            </tr>
          )
        })}
      </tbody>
    </Table>
  )
}
