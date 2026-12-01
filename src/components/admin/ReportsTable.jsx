import { Link } from 'react-router-dom'
import { Badge, Button, Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useListings } from '../../context/ListingsContext.jsx'
import { useReports } from '../../context/ReportsContext.jsx'

const colors = { open: 'warning', resolved: 'success', dismissed: 'secondary' }

export default function ReportsTable() {
  const { t, pick, date } = useLanguage()
  const { listings, setActive } = useListings()
  const { reports, setReportStatus } = useReports()

  if (reports.length === 0) return <p className="sh-muted text-center py-5">{t('admin.reports.empty')}</p>

  const onResolve = (report) => {
    setActive(report.listingId, false)
    setReportStatus(report.id, 'resolved')
  }

  return (
    <Table responsive className="align-middle bg-white">
      <thead>
        <tr>
          <th>{t('host.listings.place')}</th>
          <th>{t('admin.reports.reporter')}</th>
          <th>{t('admin.reports.reason')}</th>
          <th>{t('admin.reports.date')}</th>
          <th>{t('host.listings.status')}</th>
          <th>{t('admin.actions')}</th>
        </tr>
      </thead>
      <tbody>
        {[...reports].reverse().map((r) => {
          const place = listings.find((l) => l.id === r.listingId)
          return (
            <tr key={r.id}>
              <td>
                {place ? <Link to={`/listing/${place.id}`}>{pick(place.title)}</Link> : t('admin.reports.deleted')}
              </td>
              <td>{r.reporterName}</td>
              <td>{t(`report.reasons.${r.reason}`)}</td>
              <td>{date(r.createdAt)}</td>
              <td><Badge bg={colors[r.status]} text={r.status === 'open' ? 'dark' : undefined}>{t(`admin.reports.status.${r.status}`)}</Badge></td>
              <td>
                {r.status === 'open' && (
                  <div className="d-flex flex-wrap gap-2">
                    <Button size="sm" variant="primary" onClick={() => onResolve(r)}>{t('admin.reports.resolve')}</Button>
                    <Button size="sm" variant="outline-secondary" onClick={() => setReportStatus(r.id, 'dismissed')}>{t('admin.reports.dismiss')}</Button>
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
