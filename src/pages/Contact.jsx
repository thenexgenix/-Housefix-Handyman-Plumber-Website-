import { useState } from 'react'
import SocialButtons from '../components/SocialButtons/SocialButtons'
import bannerImg from '../assets/pages/banner-contact.jpg'
import './Contact.css'

const emptyForm = { name: '', email: '', address: '', phone: '', message: '' }

const fields = [
  { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'johndoe@gmail.com' },
  { name: 'address', label: 'Your Address', type: 'text', placeholder: '3249 Henery Street, Wichita' },
  { name: 'phone', label: 'Phone Number (Optional)', type: 'tel', placeholder: '+123 000 000' },
]

function validate(form) {
  const errors = {}

  if (!form.name.trim()) {
    errors.name = 'Please enter your name'
  }
  if (!form.email.trim()) {
    errors.email = 'Please enter your email'
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Please enter a valid email'
  }
  if (!form.address.trim()) {
    errors.address = 'Please enter your address'
  }
  if (form.phone && !/^[0-9+()\-\s]{7,}$/.test(form.phone)) {
    errors.phone = 'Please enter a valid phone number'
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters'
  }

  return errors
}

function LocationIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21.5s-7-6.2-7-11.8a7 7 0 0 1 14 0c0 5.6-7 11.8-7 11.8z" />
      <circle cx="12" cy="9.7" r="2.6" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16.9v2.7a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3 5.4 1.8 1.8 0 0 1 4.8 3.4h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9L8.3 10.5a14.4 14.4 0 0 0 5.4 5.4l1.2-1.2a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.5.6a1.8 1.8 0 0 1 1.5 1.9z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="36" height="28" viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.5" y="2" width="33" height="24" rx="2.5" />
      <path d="m3 4 15 12L33 4" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 9 9" />
      <path d="M12 7v5l3 2" />
      <path d="M15.5 3.7v.01M18.4 5.6v.01M20.3 8.5v.01" strokeWidth="2" />
    </svg>
  )
}

function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [isSent, setIsSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setIsSent(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const newErrors = validate(form)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setIsSent(true)
      setForm(emptyForm)
    }
  }

  return (
    <>
      <section className="contact-banner" style={{ backgroundImage: `url(${bannerImg})` }}>
        <h1 className="visually-hidden">Contact Us</h1>
      </section>

      <section className="contact">
        <div className="container">
          <div className="contact-card">
            <div className="contact-info">
              <div className="contact-info-item">
                <LocationIcon />
                <h3 className="contact-info-title-case">Head Office</h3>
                <p>3249 Henery Street, Wichita, Kansas 67204</p>
              </div>

              <div className="contact-info-item">
                <PhoneIcon />
                <h3>Office Phone</h3>
                <p className="contact-info-lines">
                  <a href="tel:+13168318372">+ 316-831-8372</a>
                  <a href="tel:+13162046225">+ 316-204-6225</a>
                </p>
                <p>Emergency 24/7 Hotline</p>
                <p>
                  <a href="tel:+15559345677">+ 1 555 9345 677</a>
                </p>
              </div>

              <div className="contact-info-item">
                <MailIcon />
                <h3>Email</h3>
                <p className="contact-info-lines">
                  <a href="mailto:info@underrrated.com">info@underrrated.com</a>
                  <a href="mailto:hello@website.com">hello@website.com</a>
                </p>
              </div>

              <div className="contact-info-item">
                <ClockIcon />
                <h3>Working Hours</h3>
                <p>Mon-Fri -9 AM-5 PM Sat - 9AM- 3 PM</p>
              </div>

              <SocialButtons size={40} className="contact-social" />
            </div>

            <div className="contact-form-box">
              <h2 className="contact-form-title">Request Your Services Today</h2>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                {fields.map((field) => (
                  <div className="form-field" key={field.name}>
                    <label htmlFor={`contact-${field.name}`}>{field.label}</label>
                    <input
                      id={`contact-${field.name}`}
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={form[field.name]}
                      onChange={handleChange}
                    />
                    {errors[field.name] && <span className="form-error">{errors[field.name]}</span>}
                  </div>
                ))}

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Enter your message"
                    value={form.message}
                    onChange={handleChange}
                  ></textarea>
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="contact-submit">
                  Submit
                </button>
                {isSent && <p className="form-success">Thanks! Your request has been sent.</p>}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
