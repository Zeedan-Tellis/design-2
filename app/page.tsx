import HeroSlider from "@/components/sections/HeroSlider";
import Intro from "@/components/sections/Intro";
import WelcomeSection from "@/components/sections/WelcomeSection";
import ServicesSection from "@/components/sections/ServicesSection";
import VideoSection from "@/components/sections/VideoSection";
import ServicesSection10 from "@/components/sections/ServicesSection10";
import OpeningHoursSection from "@/components/sections/OpeningHoursSection";
import GallerySection from "@/components/sections/GallerySection";
import BrandsSection from "@/components/sections/BrandsSection";
import PricingSection from "@/components/sections/PricingSection";
import PromoBanner from "@/components/sections/PromoBanner";
import BodySoulSection from "@/components/sections/BodySoulSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection2 from "@/components/sections/PricingSection2";
import BookBanner from "@/components/sections/BookBanner";
import Footer from "@/components/layout/Footer";
import ExperienceSection from "@/components/sections/ExperienceSection";
import Banner4 from "@/components/sections/Banner4";
import Blog1 from "@/components/sections/Blog1";
import Banner5 from "@/components/sections/Banner5";
import HeadingSection from "@/components/sections/HeadingSection";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Intro />
      <WelcomeSection watermark="Welcome To"
                title="Massage Therapy Center"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <ServicesSection  watermark="Feel Special"
                title="Making You More Stylish"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <VideoSection/>
      <ServicesSection10 watermark="Our Services"
                title="The Art Of Natural Beauty"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <OpeningHoursSection />
      <GallerySection watermark="Our Gallery"
                title="Beautiful Skin Starts Here"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <BrandsSection />
      <PricingSection2 watermark="Best Deals" title="Caring For Your Comforts" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <PromoBanner />
      <BodySoulSection  watermark="Be Natural"
          title="Body And Soul Together"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/>
      <TestimonialsSection watermark="Testimonials" title="What Our Clients Say" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <BookBanner />
      <ExperienceSection watermark="Experience"
          title="Feel Natural, Be Natural"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/>
      <Banner4 />
      <Blog1 watermark="Our Blog"
          title="Latest News And Events"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/>
      <Banner5 />
      <Footer />
    </>
  );
}
