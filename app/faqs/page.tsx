"use client";

import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import Faq from "@/components/sections/Faq";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import VideoSection from "@/components/sections/VideoSection";

export default function FaqPage() {
  return (
    <>
    <AboutHero 
            title="FAQs"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="FAQs"
          />
          <Faq watermark="Need Help"
                      title="Frequently Asked Questions"
                      description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
          <Banner5/>
          <Footer/>
    </>
  );
}