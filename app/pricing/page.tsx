"use client";

import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import GiftCards from "@/components/sections/GiftCard";
import GiftSection from "@/components/sections/GiftSection";
import HeadingSection from "@/components/sections/HeadingSection";
import PricingSection from "@/components/sections/PricingSection";
import PricingSection2 from "@/components/sections/PricingSection2";
import ServicesSection10 from "@/components/sections/ServicesSection10";


export default function PricingPage() {
 
  return (
    <>
      <AboutHero 
              title="Pricing Plans"
              description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
              breadcrumb="Pricing Plans"
            />
            <PricingSection2 watermark={"Best Deals"} title={"Caring For Your Comforts"} description={"Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"}/>
            <GiftSection watermark="Experience"
                title="Feel Natural, Be Natural"
                description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"/>
            <ServicesSection10 watermark={"Our Services"} title={"The Art Of Natural Beauty"} description={"Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"}/>
            <PricingSection/>
            <GiftCards watermark="Gift Cards" title="Experience Life With Colors" description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus" />
            <Banner5/>
            <Footer/>
    </>
  );
}