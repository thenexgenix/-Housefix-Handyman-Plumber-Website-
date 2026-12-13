import TeamCard from '../TeamCard/TeamCard'
import { experts } from '../../data/team'
import './Experts.css'

function Experts() {
  return (
    <section className="experts">
      <div className="container">
        <h2 className="experts-title">Get to Know the Experts</h2>
        <div className="experts-grid">
          {experts.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experts
