import { Link, NavLink } from 'react-router-dom'
import { Button, Container, Nav, NavDropdown, Navbar as BsNavbar } from 'react-bootstrap'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { homeForRole, hostEntry, useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { t, toggleLang } = useLanguage()
  const { user, logout } = useAuth()
  const hostLink = hostEntry(user)

  return (
    <BsNavbar expand="lg" className="sh-navbar bg-white border-bottom" sticky="top">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold">
          <span className="sh-logo">ش</span>
          <span>{t('brand')}</span>
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-nav" />
        <BsNavbar.Collapse id="main-nav">
          <Nav className="mx-lg-auto gap-lg-3">
            <Nav.Link as={NavLink} to="/" end>{t('nav.home')}</Nav.Link>
            <Nav.Link as={NavLink} to="/search">{t('nav.browse')}</Nav.Link>
            <Nav.Link as={NavLink} to="/quiz">{t('nav.roommate')}</Nav.Link>
            {user?.role === 'seeker' && <Nav.Link as={NavLink} to="/account">{t('nav.myBookings')}</Nav.Link>}
            {hostLink && <Nav.Link as={NavLink} to={hostLink.to} state={hostLink.state}>{t('nav.listPlace')}</Nav.Link>}
          </Nav>
          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            <Button variant="outline-secondary" size="sm" onClick={toggleLang}>
              <i className="bi bi-translate me-1" aria-hidden="true" />
              {t('langSwitch')}
            </Button>
            {user ? (
              <NavDropdown title={user.name} align="end" id="user-menu">
                <NavDropdown.Item as={Link} to={homeForRole[user.role]}>
                  {t('nav.dashboard')}
                </NavDropdown.Item>
                <NavDropdown.Item as="button" onClick={logout}>
                  {t('nav.logout')}
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <Button as={Link} to="/login" variant="link" className="text-decoration-none sh-text">
                  {t('nav.login')}
                </Button>
                <Button as={Link} to="/register" variant="primary">
                  {t('nav.signup')}
                </Button>
              </>
            )}
          </div>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  )
}
