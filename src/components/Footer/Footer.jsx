import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button/Button'
import SocialButtons from '../SocialButtons/SocialButtons'
import { navigationLinks, templateLinks, legalLinks } from '../../data/footerLinks'
import locationIcon from '../../assets/icons/location.svg'
import mailIcon from '../../assets/icons/mail.svg'
import phoneIcon from '../../assets/icons/phone.svg'
import phoneRedIcon from '../../assets/icons/phone-red.svg'
import './Footer.css'

function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email')
      setIsSubscribed(false)
      return
    }

    setError('')
    setIsSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <h2>Contact us to get a quotation.</h2>
          <Button variant="red" to="/contact" className="footer-top-btn">
            Contact Us
          </Button>
        </div>

        <div className="footer-main">
          <div className="footer-contact">
            <h4 className="footer-title">Contact</h4>
            <ul className="contact-list">
              <li>
                <img src={locationIcon} alt="" width="16" height="16" />
                <span>3249 Henery Street, Kansas 67204</span>
              </li>
              <li>
                <img src={mailIcon} alt="" width="16" height="16" />
                <a href="mailto:info@template.com">info@template.com</a>
              </li>
              <li>
                <img src={phoneIcon} alt="" width="16" height="16" />
                <a href="tel:+11002345678">+ (100) 234-5678</a>
              </li>
            </ul>

            <h4 className="footer-title emergency-title">Emergency 24/7 Service</h4>
            <a href="tel:+1800777584" className="emergency-phone">
              <img src={phoneRedIcon} alt="" width="24" height="24" />
              +1-800-777-584
            </a>
          </div>

          <SocialButtons className="footer-social" />

          <div className="footer-nav">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-template">
            <h4 className="footer-title">Template</h4>
            <ul className="footer-links">
              {templateLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-newsletter">
            <h3>Newsletter</h3>
            <p>Get the latest tips and tricks, updates, offers and discount right into your mailbox.</p>
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                placeholder="Your Email"
                aria-label="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button type="submit">Subscribe Now</Button>
            </form>
            {error && <p className="newsletter-error">{error}</p>}
            {isSubscribed && <p className="newsletter-success">Thanks for subscribing!</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; Copyright 2025 by Housefix. Designed &amp; Developed by Hexwaave.</p>
          <div className="legal-links">
            {legalLinks.map((link) => (
              <Link key={link.label} to={link.path}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
