import SectionHeading from '../SectionHeading/SectionHeading'
import Button from '../Button/Button'
import offers from '../../data/offers'
import './SpecialOffers.css'

function SpecialOffers() {
  return (
    <section className="offers">
      <div className="container">
        <SectionHeading label="Special Offer" title="Get Plumbing Service with Special Offers" />

        <div className="offers-grid">
          {offers.map((offer) => (
            <div key={offer.id} className={offer.isFeatured ? 'offer-card featured' : 'offer-card'}>
              <img src={offer.image} alt={offer.title} className="offer-image" />
              <div className="offer-body">
                <p className="offer-discount">{offer.discount}</p>
                <h3>{offer.title}</h3>
                <p className="offer-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Gravida maecenas volutpat urna, euismod. Id
                  velit id aenean iaculis luctus. Sociis suspendisse condimentum id tincidunt orci a.
                </p>
                <Button variant="red" to="/contact" className="offer-btn">
                  Contact Us
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers
