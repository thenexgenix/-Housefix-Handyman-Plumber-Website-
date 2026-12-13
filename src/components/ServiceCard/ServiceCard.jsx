import { Link } from 'react-router-dom'
import './ServiceCard.css'

function ServiceCard({ service, isFeatured = false }) {
  return (
    <div className={isFeatured ? 'service-card featured' : 'service-card'}>
      <img className="service-card-img" src={service.image} alt={service.title} />
      <div className="service-card-body">
        <img className="service-card-icon" src={service.icon} alt="" width="40" height="40" />
        <h3>{service.title}</h3>
        <p>{service.text}</p>
        <Link to="/services" className="learn-more">
          Learn More <span className="line-arrow"></span>
        </Link>
      </div>
    </div>
  )
}

export default ServiceCard
