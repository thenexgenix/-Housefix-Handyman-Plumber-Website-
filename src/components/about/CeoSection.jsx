import ceoImg from '../../assets/pages/ceo.jpg'
import quoteIcon from '../../assets/pages/quote.png'
import signature from '../../assets/pages/signature.png'
import './CeoSection.css'

function CeoSection() {
  return (
    <section className="ceo">
      <div className="container ceo-inner">
        <img src={ceoImg} alt="John Doe" className="ceo-img" />
        <div className="ceo-content">
          <img src={quoteIcon} alt="" className="ceo-quote-icon" />
          <p className="ceo-quote">
            Helping people to solve sanitary problems with effective solutions over the last 25 years
          </p>
          <h3 className="ceo-name">John Doe</h3>
          <p className="ceo-role">CEO & Director of Housefix</p>
          <img src={signature} alt="Signature" className="ceo-signature" />
        </div>
      </div>
    </section>
  )
}

export default CeoSection
