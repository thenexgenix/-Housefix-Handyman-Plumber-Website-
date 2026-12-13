import Button from '../Button/Button'
import personImg from '../../assets/home/hero-person.png'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <h1>Plumbing Experts Right at Your Doorstep</h1>
          <p>
            Our plumbers are the most recognized professionals globally because we’re committed to excellent
            service, and nothing wears on homeowners like the idea of handling plumbing problems.
          </p>
          <div className="hero-buttons">
            <Button to="/contact" className="hero-btn">
              Request a Job Estimate
            </Button>
            <Button variant="outline-light" to="/pricing" className="hero-btn">
              Pricing Plans
            </Button>
          </div>
        </div>

        <img className="hero-person" src={personImg} alt="Smiling plumber holding a pipe wrench" width="1008" height="1460" />
      </div>
    </section>
  )
}

export default Hero
