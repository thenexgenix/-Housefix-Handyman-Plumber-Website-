import mailIcon from '../../assets/icons/mail-line.svg'
import phoneIcon from '../../assets/icons/phone-line.svg'
import SocialButtons from '../SocialButtons/SocialButtons'
import './TopBar.css'

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <p>Working Time: Mon - Thu 9:00 AM - 5:00 PM</p>

        <div className="topbar-contact">
          <a href="mailto:info@template.com">
            <img src={mailIcon} alt="" width="16" height="16" />
            info@template.com
          </a>
          <a href="tel:+11002345678">
            <img src={phoneIcon} alt="" width="16" height="16" />
            + (100) 234-5678
          </a>
        </div>

        <SocialButtons size={20} className="topbar-social" order={['Facebook', 'Instagram', 'Twitter', 'WhatsApp']} />
      </div>
    </div>
  )
}

export default TopBar
