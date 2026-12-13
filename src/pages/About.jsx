import PageBanner from '../components/PageBanner/PageBanner'
import CeoSection from '../components/about/CeoSection'
import OurTeam from '../components/team/OurTeam'
import Vision from '../components/Vision/Vision'
import Stats from '../components/home/Stats'
import RecentWorks from '../components/home/RecentWorks'
import AboutIntro from '../components/about/AboutIntro'
import bannerImg from '../assets/pages/banner-about.jpg'

function About() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        pageName="About Us"
        title="About Us"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
      />
      <CeoSection />
      <OurTeam />
      <Vision />
      <Stats />
      <RecentWorks />
      <AboutIntro />
    </>
  )
}

export default About
