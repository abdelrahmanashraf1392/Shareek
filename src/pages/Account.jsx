import { Link } from 'react-router-dom'
import { Button, Col, Container, Row, Tab, Table, Tabs } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useBookings } from '../context/BookingsContext.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { QUIZ_KEY } from '../data/quizQuestions.js'
import { useListings } from '../context/ListingsContext.jsx'
import ListingCard from '../components/ListingCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

export default function Account() {
  const { t, pick, money, date } = useLanguage()
  const { listings, activeListings } = useListings()
  const { user } = useAuth()
  const { bookings, cancelBooking } = useBookings()
  const { favoriteIdsOf } = useFavorites()
  const [quizAnswers] = useLocalStorage(QUIZ_KEY, {})

  const myBookings = bookings.filter((b) => b.userId === user.id)
  const favoriteIds = favoriteIdsOf(user.id)
  const myFavorites = activeListings.filter((l) => favoriteIds.includes(l.id))
  const onCancel = (id) => {
    if (window.confirm(t('account.confirmCancel'))) cancelBooking(id)
  }
  const tookQuiz = Object.keys(quizAnswers).length > 0

  return (
    <Container className="py-5">
      <h1 className="h2 fw-bold mb-4">{t('account.welcome', { name: user.name })}</h1>

      <Tabs defaultActiveKey="bookings" className="mb-4">
        <Tab eventKey="bookings" title={t('account.tabs.bookings')}>
          {myBookings.length === 0 ? (
            <div className="text-center py-5">
              <p className="sh-muted">{t('account.emptyBookings')}</p>
              <Button as={Link} to="/search" variant="primary">{t('account.findPlace')}</Button>
            </div>
          ) : (
            <Table responsive className="align-middle bg-white">
              <thead>
                <tr>
                  <th>{t('account.table.place')}</th>
                  <th>{t('account.table.moveIn')}</th>
                  <th>{t('account.table.stay')}</th>
                  <th>{t('account.table.due')}</th>
                  <th>{t('account.table.status')}</th>
                  <th>{t('account.table.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {myBookings.map((b) => {
                  const place = listings.find((l) => l.id === b.listingId)
                  return (
                    <tr key={b.id}>
                      <td>
                        {place ? <Link to={`/listing/${place.id}`}>{pick(place.title)}</Link> : '-'}
                      </td>
                      <td>{date(b.moveIn)}</td>
                      <td>{t(`booking.months.m${b.months}`)}</td>
                      <td>{money(b.rent + b.deposit)}</td>
                      <td>
                        <StatusBadge status={b.status} />
                      </td>
                      <td>
                        {(b.status === 'pending' || b.status === 'accepted') && (
                          <Button size="sm" variant="outline-danger" onClick={() => onCancel(b.id)}>
                            {t('account.cancel')}
                          </Button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </Table>
          )}
        </Tab>

        <Tab eventKey="favorites" title={t('account.tabs.favorites')}>
          {myFavorites.length === 0 ? (
            <div className="text-center py-5">
              <p className="sh-muted">{t('account.emptyFavorites')}</p>
              <Button as={Link} to="/search" variant="primary">{t('account.findPlace')}</Button>
            </div>
          ) : (
            <Row className="g-4">
              {myFavorites.map((l) => (
                <Col key={l.id} md={6} lg={4}><ListingCard listing={l} /></Col>
              ))}
            </Row>
          )}
        </Tab>

        <Tab eventKey="matches" title={t('account.tabs.matches')}>
          <div className="text-center py-5">
            <p className="sh-muted">{tookQuiz ? t('account.matchesDone') : t('account.matchesIntro')}</p>
            <Button as={Link} to={tookQuiz ? '/matches' : '/quiz'} variant="primary">
              {tookQuiz ? t('account.viewMatches') : t('account.takeQuiz')}
            </Button>
          </div>
        </Tab>

        <Tab eventKey="settings" title={t('account.tabs.settings')}>
          <dl className="sh-auth-card mb-0" style={{ maxWidth: 520 }}>
            <dt className="sh-muted small">{t('auth.name')}</dt>
            <dd className="fw-semibold">{user.name}</dd>
            <dt className="sh-muted small">{t('auth.email')}</dt>
            <dd className="fw-semibold">{user.email}</dd>
            <dt className="sh-muted small">{t('account.accountType')}</dt>
            <dd className="fw-semibold mb-0">{t(`roles.${user.role}`)}</dd>
          </dl>
        </Tab>
      </Tabs>
    </Container>
  )
}
