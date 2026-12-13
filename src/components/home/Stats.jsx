import stats from '../../data/stats'
import './Stats.css'

function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <h2 className="stats-title">Providing excellent services for the last 25 years</h2>
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.id}>
              <img src={stat.icon} alt="" width="56" height="56" />
              <div>
                <p className="stat-number">
                  {stat.number}
                  <span>+</span>
                </p>
                <p className="stat-label">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
