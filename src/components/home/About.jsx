import Button from '../Button/Button'
import aboutImage from '../../assets/home/about.jpg'
import checkIcon from '../../assets/icons/check-circle.svg'
import arrowIcon from '../../assets/icons/arrow-up-right.svg'
import './About.css'

const points = ['Praesent Sodales Orci', 'Curabitur Dignissim', 'Nulla Condimentum']

function About() {
  return (
    <section className="about">
      <div className="container about-inner">
        <div className="about-image">
          <img src={aboutImage} alt="Water running from a kitchen tap into a glass" />
        </div>

        <div className="about-content">
          <h2>Taking regular plumbing care will save you time and money</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
          </p>
          <ul className="about-list">
            {points.map((point) => (
              <li key={point}>
                <img src={checkIcon} alt="" width="20" height="20" />
                {point}
              </li>
            ))}
          </ul>
          <Button to="/about" className="about-btn">
            More About Us <img src={arrowIcon} alt="" width="20" height="20" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default About
