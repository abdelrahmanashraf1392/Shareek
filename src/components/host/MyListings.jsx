import { Link } from 'react-router-dom'
import { Badge, Button, Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useListings } from '../../context/ListingsContext.jsx'

export default function MyListings({ myListings, onAddClick }) {
  const { t, pick, money } = useLanguage()
  const { setActive, removeListing } = useListings()

  if (myListings.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="sh-muted">{t('host.listings.empty')}</p>
        <Button variant="primary" onClick={onAddClick}>{t('host.listings.addFirst')}</Button>
      </div>
    )
  }

  const onDelete = (id) => {
    if (window.confirm(t('host.listings.confirmDelete'))) removeListing(id)
  }

  return (
    <Table responsive className="align-middle bg-white">
      <thead>
        <tr>
          <th>{t('host.listings.place')}</th>
          <th>{t('host.listings.type')}</th>
          <th>{t('host.listings.price')}</th>
          <th>{t('host.listings.status')}</th>
          <th>{t('host.listings.actions')}</th>
        </tr>
      </thead>
      <tbody>
        {myListings.map((l) => (
          <tr key={l.id}>
            <td>
              <div className="fw-semibold">{pick(l.title)}</div>
              <small className="sh-muted">{pick(l.area)}</small>
            </td>
            <td>{t(`kinds.${l.kind}`)}</td>
            <td>{money(l.price)}</td>
            <td>
              <Badge bg={l.active ? 'success' : 'secondary'}>
                {l.active ? t('host.listings.active') : t('host.listings.paused')}
              </Badge>
            </td>
            <td>
              <div className="d-flex flex-wrap gap-2">
                {l.active && (
                  <Button as={Link} to={`/listing/${l.id}`} size="sm" variant="outline-secondary">
                    {t('host.listings.view')}
                  </Button>
                )}
                <Button size="sm" variant="outline-secondary" onClick={() => setActive(l.id, !l.active)}>
                  {l.active ? t('host.listings.pause') : t('host.listings.resume')}
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => onDelete(l.id)}>
                  {t('host.listings.delete')}
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
