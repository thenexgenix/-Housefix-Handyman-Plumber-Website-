import { useState } from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import TestimonialCard from '../TestimonialCard/TestimonialCard'
import testimonials from '../../data/testimonials'
import './Testimonials.css'

function Testimonials() {
  const [startIndex, setStartIndex] = useState(0)
  const total = testimonials.length

  // put the current card first, then the rest in order
  const orderedCards = [...testimonials.slice(startIndex), ...testimonials.slice(0, startIndex)]

  function showPrev() {
    setStartIndex((startIndex - 1 + total) % total)
  }

  function showNext() {
    setStartIndex((startIndex + 1) % total)
  }

  return (
    <section className="testimonials">
      <div className="container">
        <SectionHeading label="Customer Testimonial" title="Our Partner & Customer Give The Best Review For Us" />

        <div className="testimonials-slider">
          <button className="slider-arrow prev" onClick={showPrev} aria-label="Previous review"></button>
          <div className="testimonials-track">
            {orderedCards.map((item) => (
              <TestimonialCard key={item.id} testimonial={item} />
            ))}
          </div>
          <button className="slider-arrow next" onClick={showNext} aria-label="Next review"></button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
