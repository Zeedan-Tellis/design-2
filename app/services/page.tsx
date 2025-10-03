import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import BodySoulSection from "@/components/sections/BodySoulSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import GiftSection from "@/components/sections/GiftSection";
import HeadingSection from "@/components/sections/HeadingSection";
import Services3 from "@/components/sections/Services3";
import Services16 from "@/components/sections/ServicesNatural";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services - Spa Magic",
  description: "Explore our premium spa and beauty services including massages, facials, body treatments, and wellness therapies.",
};

export default function ServicesPage() {
  return (
    <>
    <AboutHero 
            title="Our Services"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Our Services"
          />
          <div className="pt-20">
        <HeadingSection
          watermark="Our Services"
          title="The Art Of Natural Beauty"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
      <Services3 items={[
        {
      title: 'Massage Therapy',
      description:
        'Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis',
      image: '/images/serv-04.jpg',
      href: '/service-details',
    },
    {
      title: 'Skin Care',
      description:
        'Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis',
      image: '/images/serv-04.jpg',
      href: '/service-details',
    },
    {
      title: 'Body Treatments',
      description:
        'Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis',
      image: '/images/serv-04.jpg',
      href: '/service-details',
    },
    {
      title: 'Aromatherapy',
      description:
        'Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis',
      image: '/images/serv-04.jpg',
      href: '/service-details',
    },
    {
      title: 'Hydrotherapy',
      description:
        'Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis',
      image: '/images/serv-04.jpg',
      href: '/service-details',
    },
    {
      title: 'Herbal Care',
      description:
        'Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis',
      image: '/images/serv-04.jpg',
      href: '/service-details',
    },
      ]}/>
      
      <GiftSection/>
      {/* section */}
      <div className="pt-20">
        <HeadingSection
          watermark="Experience"
          title="Body & Soul Together"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
    <ExperienceSection/>
    <div className="pt-20">
        <HeadingSection
          watermark="Experience"
          title="Feel Natural, Be Natural"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
    <Services16/>  {/*masonry fix needed */}
    <Banner5/>
    <Footer/>
    </>
  );
}