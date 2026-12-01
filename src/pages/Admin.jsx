import { Col, Container, Row, Tab, Tabs } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import { useBookings } from '../context/BookingsContext.jsx'
import { useReports } from '../context/ReportsContext.jsx'
import UsersTable from '../components/admin/UsersTable.jsx'
import AllListings from '../components/admin/AllListings.jsx'
import AllBookings from '../components/admin/AllBookings.jsx'
import ReportsTable from '../components/admin/ReportsTable.jsx'

export default function Admin() {
  const { t } = useLanguage()
  const { users } = useAuth()
  const { listings } = useListings()
  const { bookings } = useBookings()
  const { reports } = useReports()

  const stats = [
    { key: 'users', icon: 'bi-people', value: users.length },
    { key: 'listings', icon: 'bi-house-door', value: listings.filter((l) => l.active).length },
    { key: 'bookings', icon: 'bi-calendar-check', value: bookings.length },
    { key: 'reports', icon: 'bi-flag', value: reports.filter((r) => r.status === 'open').length },
  ]

  return (
    <Container className="py-5">
      <h1 className="h2 fw-bold mb-4">{t('admin.title')}</h1>

      <Row className="g-3 mb-4">
        {stats.map((s) => (
          <Col key={s.key} sm={6} lg={3}>
            <div className="sh-stat d-flex align-items-center gap-3">
              <span className="sh-type-mark"><i className={`bi ${s.icon}`} aria-hidden="true" /></span>
              <div>
                <div className="sh-muted small">{t(`admin.stats.${s.key}`)}</div>
                <div className="fs-5 fw-bold">{s.value}</div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Tabs defaultActiveKey="reports" className="mb-4">
        <Tab eventKey="reports" title={t('admin.tabs.reports')}><ReportsTable /></Tab>
        <Tab eventKey="listings" title={t('admin.tabs.listings')}><AllListings /></Tab>
        <Tab eventKey="users" title={t('admin.tabs.users')}><UsersTable /></Tab>
        <Tab eventKey="bookings" title={t('admin.tabs.bookings')}><AllBookings /></Tab>
      </Tabs>
    </Container>
  )
}
