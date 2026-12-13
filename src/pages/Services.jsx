import PageBanner from '../components/PageBanner/PageBanner'
import ServicesSection from '../components/home/Services'
import Vision from '../components/Vision/Vision'
import Faq from '../components/Faq/Faq'
import bannerImg from '../assets/pages/banner-services.jpg'

function Services() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        pageName="Services"
        title="Our Services"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
      />
      <ServicesSection />
      <Vision />
      <Faq />
    </>
  )
}

export default Services
