import SectionHeading from '../SectionHeading/SectionHeading'
import ServiceCard from '../ServiceCard/ServiceCard'
import services from '../../data/services'
import './Services.css'

function Services() {
  return (
    <section className="services">
      <div className="container">
        <SectionHeading label="Services We Provide" title="The Best Plumbing Service & Maintenance" />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} isFeatured={service.id === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
