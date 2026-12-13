import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Button from '../Button/Button'
import navLinks from '../../data/navLinks'
import logo from '../../assets/logo.png'
import phoneIcon from '../../assets/icons/phone.svg'
import mailIcon from '../../assets/icons/mail.svg'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const { pathname } = useLocation()

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen)
  }

  function closeMenu() {
    setIsMenuOpen(false)
    setOpenDropdown(null)
  }

  function toggleDropdown(label) {
    setOpenDropdown(openDropdown === label ? null : label)
  }

  function isActive(link) {
    if (link.children.some((child) => child.path === pathname)) {
      return true
    }
    if (!link.path) {
      return false
    }
    return link.path === '/' ? pathname === '/' : pathname.startsWith(link.path)
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src={logo} alt="HouseFix" width="147" height="42" />
        </Link>

        <nav className={isMenuOpen ? 'nav open' : 'nav'}>
          <button className="menu-close" onClick={closeMenu} aria-label="Close menu"></button>

          <Button to="/contact" className="nav-mobile-btn" onClick={closeMenu}>
            Schedule a Call
          </Button>

          <ul className="nav-links">
            {navLinks.map((link) => {
              const isOpen = openDropdown === link.label
              const linkClass = isActive(link) ? 'nav-link active' : 'nav-link'

              return (
                <li key={link.label} className={isOpen ? 'nav-item open' : 'nav-item'}>
                  <div className="nav-item-top">
                    {link.path ? (
                      <Link to={link.path} className={linkClass} onClick={closeMenu}>
                        {link.label}
                      </Link>
                    ) : (
                      <button type="button" className={linkClass} onClick={() => toggleDropdown(link.label)}>
                        {link.label}
                      </button>
                    )}
                    <button
                      className="dropdown-toggle"
                      onClick={() => toggleDropdown(link.label)}
                      aria-label={`Show ${link.label} links`}
                      aria-expanded={isOpen}
                    >
                      <span className="arrow"></span>
                    </button>
                  </div>

                  <ul className="dropdown">
                    {link.children.map((child) => (
                      <li key={child.label}>
                        <NavLink to={child.path} end onClick={closeMenu}>
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>

          <div className="nav-contact">
            <a href="tel:+11002345678">
              <img src={phoneIcon} alt="" width="16" height="16" />+ (100) 234-5678
            </a>
            <a href="mailto:info@template.com">
              <img src={mailIcon} alt="" width="16" height="16" />info@template.com
            </a>
          </div>
        </nav>

        <Button to="/contact" className="header-btn">
          Schedule a Call
        </Button>

        <button className="menu-toggle" onClick={toggleMenu} aria-label="Open menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {isMenuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}
    </header>
  )
}

export default Header
