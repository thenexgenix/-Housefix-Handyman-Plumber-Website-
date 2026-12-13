import starIcon from '../../assets/icons/star.svg'
import './TestimonialCard.css'

function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <img key={star} src={starIcon} alt="" width="24" height="24" />
        ))}
      </div>
      <p className="testimonial-text">{testimonial.text}</p>
      <div className="testimonial-author">
        <img src={testimonial.avatar} alt={testimonial.name} width="60" height="60" />
        <div>
          <h4>{testimonial.name}</h4>
          <p>{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

export default TestimonialCard
