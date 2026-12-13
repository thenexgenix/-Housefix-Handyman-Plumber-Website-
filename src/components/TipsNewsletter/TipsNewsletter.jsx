import { useState } from 'react'
import './TipsNewsletter.css'

function TipsNewsletter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage('Please enter a valid email')
      return
    }
    setMessage('Thanks for subscribing!')
    setEmail('')
  }

  return (
    <section className="tips-newsletter">
      <div className="container">
        <h2 className="tips-title">Get quick tips and tricks to fix your daily plumbing</h2>
        <p className="tips-text">Get the latest tips and tricks, updates, offers and discount right into your mailbox.</p>

        <form className="tips-form" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            placeholder="Your Email"
            aria-label="Your Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setMessage('')
            }}
          />
          <button type="submit">Subscribe Now</button>
        </form>
        {message && <p className="tips-message">{message}</p>}
      </div>
    </section>
  )
}

export default TipsNewsletter
