import SectionHeading from '../SectionHeading/SectionHeading'
import TeamCard from '../TeamCard/TeamCard'
import team from '../../data/team'
import './OurTeam.css'

function OurTeam({ members = team }) {
  return (
    <section className="our-team">
      <div className="container">
        <SectionHeading label="Our Team" title="We Have Professional Head Of Team Working" />
        <div className="our-team-grid">
          {members.map((member, index) => (
            <TeamCard key={index} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default OurTeam
