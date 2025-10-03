"use client";

import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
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
          {/* faq section */}
          <Banner5/>
          <Footer/>
    </>
  );
}