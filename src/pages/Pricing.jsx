import PageBanner from '../components/PageBanner/PageBanner'
import SpecialOffers from '../components/SpecialOffers/SpecialOffers'
import PricingSection from '../components/home/Pricing'
import bannerImg from '../assets/pages/banner-pricing.jpg'

function Pricing() {
  return (
    <>
      <PageBanner
        image={bannerImg}
        pageName="Our Pricing"
        title="Our Pricing"
        text="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
      />
      <SpecialOffers />
      <PricingSection />
    </>
  )
}

export default Pricing
