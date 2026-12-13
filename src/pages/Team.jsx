import PageBanner from '../components/PageBanner/PageBanner'
import Experts from '../components/team/Experts'
import OurTeam from '../components/team/OurTeam'
import Stats from '../components/home/Stats'
import Vision from '../components/Vision/Vision'
import Faq from '../components/Faq/Faq'
import team from '../data/team'
import bannerImg from '../assets/pages/banner-team.jpg'

function Team() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        pageName="Our Team"
        title="Our Team"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
      />
      <Experts />
      <OurTeam members={[...team, ...team]} />
      <Stats />
      <Vision />
      <Faq />
    </>
  )
}

export default Team
