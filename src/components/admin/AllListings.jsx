import { Link } from 'react-router-dom'
import { Badge, Button, Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useListings } from '../../context/ListingsContext.jsx'

export default function AllListings() {
  const { t, pick, money } = useLanguage()
  const { users } = useAuth()
  const { listings, setActive, removeListing } = useListings()

  const ownerName = (id) => users.find((u) => u.id === id)?.name || '-'

  const onDelete = (id) => {
    if (window.confirm(t('host.listings.confirmDelete'))) removeListing(id)
  }

  return (
    <Table responsive className="align-middle bg-white">
      <thead>
        <tr>
          <th>{t('host.listings.place')}</th>
          <th>{t('admin.listings.host')}</th>
          <th>{t('host.listings.price')}</th>
          <th>{t('host.listings.status')}</th>
          <th>{t('admin.actions')}</th>
        </tr>
      </thead>
      <tbody>
        {listings.map((l) => (
          <tr key={l.id}>
            <td>
              <div className="fw-semibold">{pick(l.title)}</div>
              <small className="sh-muted">{pick(l.area)}</small>
            </td>
            <td>{ownerName(l.ownerId)}</td>
            <td>{money(l.price)}</td>
            <td>
              <Badge bg={l.active ? 'success' : 'secondary'}>
                {l.active ? t('host.listings.active') : t('admin.listings.hidden')}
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
                  {l.active ? t('admin.listings.hide') : t('admin.listings.show')}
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
