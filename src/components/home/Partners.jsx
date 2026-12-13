import SectionHeading from '../SectionHeading/SectionHeading'
import partners from '../../data/partners'
import './Partners.css'

function Partners() {
  return (
    <section className="partners">
      <div className="container">
        <SectionHeading label="Worked With" title="Our Partners" align="left" />
        <div className="partners-grid">
          {partners.map((partner) => (
            <div className="partner-logo" key={partner.name}>
              <img src={partner.logo} alt={partner.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Partners
