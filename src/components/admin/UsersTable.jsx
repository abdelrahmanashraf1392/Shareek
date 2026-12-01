import { Badge, Button, Table } from 'react-bootstrap'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function UsersTable() {
  const { t } = useLanguage()
  const { users, blockedIds, toggleBlock } = useAuth()

  return (
    <Table responsive className="align-middle bg-white">
      <thead>
        <tr>
          <th>{t('admin.users.name')}</th>
          <th>{t('admin.users.email')}</th>
          <th>{t('admin.users.role')}</th>
          <th>{t('admin.users.status')}</th>
          <th>{t('admin.actions')}</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => {
          const blocked = blockedIds.includes(u.id)
          return (
            <tr key={u.id}>
              <td className="fw-semibold">{u.name}</td>
              <td>{u.email}</td>
              <td>{t(`roles.${u.role}`)}</td>
              <td>
                <Badge bg={blocked ? 'danger' : 'success'}>
                  {blocked ? t('admin.users.blocked') : t('admin.users.active')}
                </Badge>
              </td>
              <td>
                {u.role !== 'admin' && (
                  <Button size="sm" variant="outline-secondary" onClick={() => toggleBlock(u.id)}>
                    {blocked ? t('admin.users.unblock') : t('admin.users.block')}
                  </Button>
                )}
              </td>
            </tr>
          )
        })}
      </tbody>
    </Table>
  )
}
