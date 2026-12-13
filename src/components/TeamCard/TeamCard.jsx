import facebookIcon from '../../assets/icons/team/facebook.svg'
import linkedinIcon from '../../assets/icons/team/linkedin.svg'
import twitterIcon from '../../assets/icons/team/twitter.svg'
import telegramIcon from '../../assets/icons/team/telegram.svg'
import mailIcon from '../../assets/icons/team/mail.svg'
import './TeamCard.css'

const socials = [
  { name: 'Facebook', icon: facebookIcon },
  { name: 'LinkedIn', icon: linkedinIcon },
  { name: 'Twitter', icon: twitterIcon },
  { name: 'Telegram', icon: telegramIcon },
  { name: 'Email', icon: mailIcon },
]

function TeamCard({ member }) {
  return (
    <div className="team-card">
      <img src={member.image} alt={member.name} className="team-card-img" />
      <div className="team-card-body">
        <h3 className="team-card-name">{member.name}</h3>
        <p className="team-card-role">{member.role}</p>
        <div className="team-card-socials">
          {socials.map((social) => (
            <button type="button" key={social.name} aria-label={social.name}>
              <img src={social.icon} alt="" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeamCard
