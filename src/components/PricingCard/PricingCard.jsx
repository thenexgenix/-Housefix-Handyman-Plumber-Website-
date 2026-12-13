import Button from '../Button/Button'
import checkIcon from '../../assets/icons/check-circle.svg'
import './PricingCard.css'

function PricingCard({ plan, isAnnual }) {
  const price = isAnnual ? plan.price * 10 : plan.price

  return (
    <div className={plan.isFeatured ? 'pricing-card featured' : 'pricing-card'}>
      <h3>{plan.title}</h3>
      <p className="price">
        <span className="price-amount">${price}</span>
        <span className="price-period">/{isAnnual ? 'Year' : 'Month'}</span>
      </p>
      <ul className="pricing-features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <img src={checkIcon} alt="" width="18" height="18" />
            {feature}
          </li>
        ))}
      </ul>
      <Button variant={plan.isFeatured ? 'primary' : 'outline'} to="/contact" className="pricing-btn">
        Get Started
      </Button>
    </div>
  )
}

export default PricingCard
