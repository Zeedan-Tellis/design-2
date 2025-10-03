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
      <div className="bg-[#f7f4f0] p-25 pb-15">
      <div className="flex justify-center">
        <HeadingSection
          watermark="Be Natural"
          title="Feel Natural, Be Natural"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
      <ServicesSection />
      </div>
      <div className="flex justify-center mt-15">
        <HeadingSection
          watermark="Experience"
          title="Body & Soul Together"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
      <ExperienceSection />
      <VideoSection />
      <div className="flex justify-center mt-18">
        <HeadingSection
          watermark="Welcome To"
          title="Massage Therapy Center"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
      <ServicesSection10 />
      <PricingSection />
      <TeamSection />
      <Banner5 />
      <TestimonialsSection />
      <div className="bg-stone-200">
        <div className="pt-20 ">
          <HeadingSection
            watermark="Contact Us"
            title="Have Any Questions?"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
          />
        </div>
        <div className="flex flex-row justify-center mt-10 mx-32 pb-15 items-center gap-12">
          <div className="ml-20 flex justify-center items-center">
            <ContactMap width={700} height={400} />
          </div>
          <div>
            <ContactDetails />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
