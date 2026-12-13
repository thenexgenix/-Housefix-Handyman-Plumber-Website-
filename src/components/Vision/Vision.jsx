import visionItems from '../../data/vision'
import visionBg from '../../assets/pages/vision-bg.jpg'
import './Vision.css'

function Vision() {
  return (
    <section className="vision" style={{ backgroundImage: `url(${visionBg})` }}>
      <div className="container vision-inner">
        <p className="vision-label">
          OUR VISION
          <span className="line-arrow"></span>
        </p>
        <h2 className="vision-title">Give The Best Service & Scale Up Our Branch Office Work</h2>
        <div className="vision-grid">
          {visionItems.map((item) => (
            <div className="vision-card" key={item.id}>
              <img src={item.icon} alt="" className="vision-icon" />
              <h3 className="vision-card-title">{item.title}</h3>
              <p className="vision-card-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Vision
