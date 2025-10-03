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
      <Services3 watermark="Our Services"
          title="The Art of Natural Beauty"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/>

      <GiftSection watermark="Experience"
          title="Feel Natural, Be Natural"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/>
      <ExperienceSection watermark="Experience"
          title="Body & Soul Together"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      <Services16 watermark="Experience"
          title="Feel Natural, Be Natural"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/> 
      <Banner5 />
      <Footer />
    </>
  );
}