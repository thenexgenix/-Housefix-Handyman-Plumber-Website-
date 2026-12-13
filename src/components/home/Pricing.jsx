import { useState } from 'react'
import SectionHeading from '../SectionHeading/SectionHeading'
import PricingCard from '../PricingCard/PricingCard'
import pricingPlans from '../../data/pricingPlans'
import './Pricing.css'

function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section className="pricing">
      <div className="container">
        <SectionHeading label="Pricing Plans" title="Affordable Pricing Plans" />

        <div className="pricing-toggle">
          <span>Monthly</span>
          <button
            className={isAnnual ? 'toggle on' : 'toggle'}
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Switch between monthly and annual prices"
          >
            <span className="toggle-knob"></span>
          </button>
          <span>Annual</span>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} isAnnual={isAnnual} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
