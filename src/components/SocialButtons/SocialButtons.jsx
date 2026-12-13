import { socialLinks } from '../../data/footerLinks'
import './SocialButtons.css'

function SocialButtons({ size = 32, className = 'social-buttons', order }) {
  const links = order ? order.map((name) => socialLinks.find((item) => item.name === name)) : socialLinks

  return (
    <div className={className}>
      {links.map((item) => (
        <button type="button" key={item.name} className="social-btn" aria-label={item.name}>
          <img src={item.icon} alt="" width={size} height={size} />
        </button>
      ))}
    </div>
  )
}

export default SocialButtons
