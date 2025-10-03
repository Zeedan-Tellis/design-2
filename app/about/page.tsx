import AboutHero from "@/components/sections/AboutHero";
import AboutContentSection1 from "@/components/sections/Intro";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection10 from "@/components/sections/ServicesSection10";
import PricingSection2 from "@/components/sections/PricingSection2";
import VideoSection from "@/components/sections/VideoSection";
import TeamSection from "@/components/sections/TeamSection";
import PromoBanner from "@/components/sections/PromoBanner";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PricingSection from "@/components/sections/PricingSection";
import BodySoulSection from "@/components/sections/BodySoulSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import WelcomeSection from "@/components/sections/WelcomeSection";
import Banner5 from "@/components/sections/Banner5";
import Footer from "@/components/layout/Footer";
import HeadingSection from "@/components/sections/HeadingSection";
import ContactMap from "@/components/sections/ContactMap";
import ContactDetails from "@/components/sections/ContactDetails";

export default function AboutPage() {
  return (
    <>
      <AboutHero
        title="About Spa Magic"
        description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        breadcrumb="About Us"
      />
      <AboutContentSection1 />
       <div className="bg-[#f7f4f0]">
      <ServicesSection  watermark="Be Natural"
                      title="Feel Natural, Be Natural"
                      description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      </div>
      <ExperienceSection watermark="Experience"
                title="Body And Soul Together"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <VideoSection />
      <ServicesSection10 watermark="Welcome To"
                      title="Massage Therapy Center"
                      description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <PricingSection />
      <div className="mt-60">
      <TeamSection  watermark="Our Team"
                      title="Relax, You're In Good Hands"
                      description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      </div>
      <Banner5 />
      <div className="m-15 mb-0">
      <TestimonialsSection watermark="Testimonials" title="What Our Clients Say" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      </div>
      <ContactSection watermark="Contact Us" title="Have Any Questions?" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <Footer />
    </>
  );
}
