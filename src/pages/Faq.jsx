import PageBanner from '../components/PageBanner/PageBanner'
import FaqSection from '../components/Faq/Faq'
import TipsNewsletter from '../components/TipsNewsletter/TipsNewsletter'
import bannerImg from '../assets/pages/banner-faq.jpg'

function Faq() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        pageName="FAQ"
        title="FAQ"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
      />
      <FaqSection />
      <TipsNewsletter />
    </>
  )
}

export default Faq
