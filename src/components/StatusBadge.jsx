import { Badge } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'

const colors = { pending: 'warning', accepted: 'success', rejected: 'danger', cancelled: 'secondary' }

export default function StatusBadge({ status }) {
  const { t } = useLanguage()
  return (
    <Badge bg={colors[status]} text={status === 'pending' ? 'dark' : undefined}>
      {t(`booking.status.${status}`)}
    </Badge>
  )
}
