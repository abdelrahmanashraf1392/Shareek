import { useState } from 'react'
import { Col, Container, Row, Tab, Tabs } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useListings } from '../context/ListingsContext.jsx'
import { useBookings } from '../context/BookingsContext.jsx'
import { totalEarnings } from '../utils/earnings.js'
import MyListings from '../components/host/MyListings.jsx'
import AddListingForm from '../components/host/AddListingForm.jsx'
import BookingRequests from '../components/host/BookingRequests.jsx'
import Earnings from '../components/host/Earnings.jsx'

export default function Host() {
  const { t, money } = useLanguage()
  const { user } = useAuth()
  const { listings } = useListings()
  const { bookings } = useBookings()
  const [tab, setTab] = useState('listings')
  const [formKey, setFormKey] = useState(0)

  const myListings = listings.filter((l) => l.ownerId === user.id)
  const myListingIds = myListings.map((l) => l.id)
  const myBookings = bookings.filter((b) => myListingIds.includes(b.listingId))

  const stats = [
    { key: 'listings', icon: 'bi-house-door', value: myListings.filter((l) => l.active).length },
    { key: 'pending', icon: 'bi-hourglass-split', value: myBookings.filter((b) => b.status === 'pending').length },
    { key: 'accepted', icon: 'bi-check-circle', value: myBookings.filter((b) => b.status === 'accepted').length },
    { key: 'earnings', icon: 'bi-cash-stack', value: money(totalEarnings(myBookings)) },
  ]

  return (
    <Container className="py-5">
      <h1 className="h2 fw-bold mb-4">{t('host.title')}</h1>

      <Row className="g-3 mb-4">
        {stats.map((s) => (
          <Col key={s.key} sm={6} lg={3}>
            <div className="sh-stat d-flex align-items-center gap-3">
              <span className="sh-type-mark"><i className={`bi ${s.icon}`} aria-hidden="true" /></span>
              <div>
                <div className="sh-muted small">{t(`host.stats.${s.key}`)}</div>
                <div className="fs-5 fw-bold">{s.value}</div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Tabs activeKey={tab} onSelect={(key) => setTab(key)} mountOnEnter className="mb-4">
        <Tab eventKey="listings" title={t('host.tabs.listings')}>
          <MyListings myListings={myListings} onAddClick={() => setTab('add')} />
        </Tab>
        <Tab eventKey="add" title={t('host.tabs.add')}>
          <AddListingForm key={formKey} onAdded={() => { setFormKey(formKey + 1); setTab('listings') }} />
        </Tab>
        <Tab eventKey="requests" title={t('host.tabs.requests')}>
          <BookingRequests myBookings={myBookings} myListings={myListings} />
        </Tab>
        <Tab eventKey="earnings" title={t('host.tabs.earnings')}>
          <Earnings myBookings={myBookings} myListings={myListings} />
        </Tab>
      </Tabs>
    </Container>
  )
}
