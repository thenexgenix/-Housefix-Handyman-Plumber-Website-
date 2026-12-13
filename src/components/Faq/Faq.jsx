import { useState } from 'react'
import faqs from '../../data/faqs'
import './Faq.css'

function Chevron() {
  return (
    <svg className="faq-chevron" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Faq() {
  const [openId, setOpenId] = useState(1)

  function toggle(id) {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="faq">
      <div className="container">
        <p className="section-label faq-label">
          Question And Answer
          <span className="line-arrow"></span>
        </p>

        <div className="faq-inner">
          <div className="faq-intro">
            <h2 className="faq-title">Frequently Asked Question</h2>
            <p className="faq-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis,
              pulvinar dapibus leo.
            </p>
          </div>

          <div className="faq-list">
            {faqs.map((item) => {
              const isOpen = openId === item.id
              return (
                <div className={isOpen ? 'faq-item open' : 'faq-item'} key={item.id}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggle(item.id)}
                  >
                    {item.question}
                    <Chevron />
                  </button>
                  {isOpen && <p className="faq-answer">{item.answer}</p>}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Faq
