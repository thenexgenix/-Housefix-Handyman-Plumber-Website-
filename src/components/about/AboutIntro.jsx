import SectionHeading from '../SectionHeading/SectionHeading'
import aboutImg from '../../assets/pages/about-wide.jpg'
import checkIcon from '../../assets/icons/check-circle.svg'
import './AboutIntro.css'

const points = [
  'Praesent Sodales',
  'Curabitur Dignissim',
  'Nulla Condimentum',
  'Praesent Sodales',
  'Curabitur Dignissim',
  'Nulla Condimentum',
]

function AboutIntro() {
  return (
    <section className="about-intro">
      <div className="container about-intro-inner">
        <img src={aboutImg} alt="Plumber at work" className="about-intro-img" />
        <div className="about-intro-content">
          <SectionHeading label="About Us" title="Give The Best Service & Scale Up Our Branch Office Work" align="left" />
          <p className="about-intro-text">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis tenetur maxime labore recusandae enim
            dolore, nesciunt, porro molestias ullam eum atque harum! Consectetur, facilis maxime ratione fugiat
            laborum omnis atque quae, molestiae rem perspiciatis veritatis cumque ex minima.
          </p>
          <ul className="about-intro-list">
            {points.map((point, index) => (
              <li key={index}>
                <img src={checkIcon} alt="" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AboutIntro
